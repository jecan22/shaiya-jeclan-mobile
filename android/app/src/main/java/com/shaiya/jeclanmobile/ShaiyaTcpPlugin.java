package com.shaiya.jeclanmobile;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;

import androidx.core.content.FileProvider;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigInteger;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.text.SimpleDateFormat;
import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Date;
import java.util.Deque;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

import javax.crypto.Cipher;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

@CapacitorPlugin(name = "ShaiyaTcp")
public class ShaiyaTcpPlugin extends Plugin {

    private static final String TAG = "ShaiyaTcpPlugin";
    private static final int MAX_LOG_LINES = 2500;
    private static final int RING_MAX = 200;
    private static final long GAME_HEARTBEAT_INTERVAL_SEC = 35L;
    private static final byte[] STREAM_END_SENTINEL = new byte[0];

    private final Deque<String> logBuffer = new ArrayDeque<>(MAX_LOG_LINES + 32);
    private final Object logLock = new Object();
    private final AtomicBoolean persistPending = new AtomicBoolean(false);

    private interface PacketCipher {
        byte[] process(byte[] body) throws Exception;
    }

    private static final class AesCtrLeCipher implements PacketCipher {
        private final Cipher ecbCipher;
        private final byte[] counter = new byte[16];
        private byte[] keystream = new byte[16];
        private int blockOffset = 16;

        AesCtrLeCipher(byte[] key16, byte[] iv16) throws Exception {
            this.ecbCipher = Cipher.getInstance("AES/ECB/NoPadding");
            this.ecbCipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(Arrays.copyOf(key16, 16), "AES"));
            System.arraycopy(iv16, 0, this.counter, 0, Math.min(iv16.length, 16));
        }

        private void nextBlock() throws Exception {
            this.keystream = this.ecbCipher.doFinal(this.counter);
            this.blockOffset = 0;
            // Shaiya EP6 increments the 128-bit AES-CTR counter in Little-Endian byte order
            for (int i = 0; i < 16; i++) {
                int v = (this.counter[i] & 0xFF) + 1;
                this.counter[i] = (byte) (v & 0xFF);
                if (v <= 0xFF) break;
            }
        }

        @Override
        public synchronized byte[] process(byte[] data) throws Exception {
            byte[] out = new byte[data.length];
            for (int i = 0; i < data.length; i++) {
                if (blockOffset >= 16) {
                    nextBlock();
                }
                out[i] = (byte) (data[i] ^ keystream[blockOffset++]);
            }
            return out;
        }
    }

    private static final class XorTableCipher implements PacketCipher {
        private final byte[] table = new byte[4096];

        XorTableCipher(byte[] seed16) throws Exception {
            MessageDigest sha = MessageDigest.getInstance("SHA-256");
            byte[] block = sha.digest(seed16);
            for (int off = 0; off < 4096; off += 32) {
                System.arraycopy(block, 0, table, off, 32);
                if (off + 32 < 4096) {
                    block = sha.digest(Arrays.copyOfRange(block, 16, 32));
                }
            }
        }

        @Override
        public byte[] process(byte[] body) {
            int len = body.length;
            byte[] out = new byte[len];
            for (int i = 0; i < len; i++) {
                out[i] = (byte) (body[i] ^ table[(len + i) & 0xFFF]);
            }
            return out;
        }
    }

    private static final class PacketEvent {
        final long timeMs;
        final boolean tx;
        final int opcode;
        final int len;
        final String hexHead;

        PacketEvent(long timeMs, boolean tx, int opcode, int len, String hexHead) {
            this.timeMs = timeMs;
            this.tx = tx;
            this.opcode = opcode;
            this.len = len;
            this.hexHead = hexHead;
        }
    }

    private static class TcpChannel {
        final Object readLock = new Object();
        final Object writeLock = new Object();
        final Object ringLock = new Object();
        Socket socket;
        OutputStream out;
        volatile boolean closing;
        volatile boolean frameQueueMode = false;
        volatile boolean decryptIncomingFrames = false;
        volatile boolean usedAesInGameHandshake = false;
        volatile int gameCryptoMode = 0;
        // 0 = plain, 1 = continuous AES-128-CTR, 2 = 4096B length-XOR
        volatile int rxCryptoState = 1;
        volatile String streamEndReason = null;
        final BlockingQueue<byte[]> frameQueue = new LinkedBlockingQueue<>();
        PacketCipher encCipher;
        PacketCipher decCipher;
        PacketCipher aesDecCipher;
        XorTableCipher xorCipher;
        byte[] aesKey;
        byte[] loginIv;

        // Telemetry & disconnection forensics
        final long openedAtMs = System.currentTimeMillis();
        volatile long lastRxMs = openedAtMs;
        volatile long lastTxMs = openedAtMs;
        volatile int rxCount = 0;
        volatile int txCount = 0;
        volatile int noisyRxLogged = 0;
        final Deque<PacketEvent> ring = new ArrayDeque<>(RING_MAX + 8);
        final AtomicBoolean disconnectDumped = new AtomicBoolean(false);
        ScheduledFuture<?> heartbeatTask;
    }

    private final Map<String, TcpChannel> channels = new ConcurrentHashMap<>();
    private final ExecutorService executor = Executors.newCachedThreadPool();
    private final ExecutorService sendExecutor = Executors.newSingleThreadExecutor();
    private final ScheduledExecutorService logWriteExecutor = Executors.newSingleThreadScheduledExecutor();
    private final ScheduledExecutorService heartbeatExecutor = Executors.newSingleThreadScheduledExecutor();

    private void addLog(String source, String message) {
        if (message == null || message.isEmpty()) return;
        String ts = new SimpleDateFormat("HH:mm:ss.SSS", Locale.US).format(new Date());
        String[] lines = message.replace("\r", "").split("\n");
        synchronized (logLock) {
            for (String part : lines) {
                String line = "[" + ts + "][" + source + "] " + part;
                Log.d(TAG, line);
                if (logBuffer.size() >= MAX_LOG_LINES) {
                    logBuffer.removeFirst();
                }
                logBuffer.addLast(line);
            }
        }
        scheduleLogPersist(false);
    }

    private void scheduleLogPersist(boolean immediate) {
        if (getContext() == null) return;
        if (immediate) {
            persistPending.set(false);
            try {
                Future<?> f = logWriteExecutor.submit(this::writeLogFileSafely);
                f.get(1500, TimeUnit.MILLISECONDS);
            } catch (Exception ignored) {
            }
            return;
        }
        if (persistPending.compareAndSet(false, true)) {
            try {
                logWriteExecutor.schedule(() -> {
                    persistPending.set(false);
                    writeLogFileSafely();
                }, 250, TimeUnit.MILLISECONDS);
            } catch (Exception ignored) {
                persistPending.set(false);
            }
        }
    }

    private String joinLogLocked() {
        StringBuilder sb = new StringBuilder(logBuffer.size() * 72);
        for (String l : logBuffer) {
            sb.append(l).append('\n');
        }
        return sb.toString();
    }

    private File getInternalLogFile() {
        return new File(getContext().getFilesDir(), "shaiya_jeclan_last_log.txt");
    }

    private synchronized void writeLogFileSafely() {
        if (getContext() == null) return;
        String snapshot;
        synchronized (logLock) {
            snapshot = joinLogLocked();
        }
        File target = getInternalLogFile();
        File tmp = new File(target.getParentFile(), "shaiya_jeclan_last_log.tmp");
        try (FileOutputStream fos = new FileOutputStream(tmp, false)) {
            fos.write(snapshot.getBytes(StandardCharsets.UTF_8));
            fos.flush();
        } catch (Exception ignored) {
            return;
        }
        if (!tmp.renameTo(target)) {
            try (FileOutputStream fos = new FileOutputStream(target, false)) {
                fos.write(snapshot.getBytes(StandardCharsets.UTF_8));
                fos.flush();
            } catch (Exception ignored) {
            }
            //noinspection ResultOfMethodCallIgnored
            tmp.delete();
        }
    }

    private static String toHexPreview(byte[] data, int maxLen) {
        if (data == null || data.length == 0) return "";
        int take = Math.min(data.length, maxLen);
        StringBuilder sb = new StringBuilder(take * 3);
        for (int i = 0; i < take; i++) {
            if (i > 0) sb.append(' ');
            sb.append(String.format(Locale.US, "%02X", data[i] & 0xFF));
        }
        if (data.length > maxLen) sb.append(" ...(").append(data.length).append("B)");
        return sb.toString();
    }

    private static void ringAdd(TcpChannel ch, boolean tx, int opcode, byte[] data) {
        if (ch == null) return;
        long now = System.currentTimeMillis();
        if (tx) {
            ch.lastTxMs = now;
            ch.txCount++;
        } else {
            ch.lastRxMs = now;
            ch.rxCount++;
        }
        String head = toHexPreview(data, 18);
        synchronized (ch.ringLock) {
            if (ch.ring.size() >= RING_MAX) {
                ch.ring.removeFirst();
            }
            ch.ring.addLast(new PacketEvent(now, tx, opcode, data != null ? data.length : 0, head));
        }
    }

    private static boolean isNoisyWorldOpcode(int opcode) {
        return opcode == 0x0E03 || opcode == 0x0603 || opcode == 0x0601 || opcode == 0x0501;
    }

    private void dumpDisconnect(String channel, TcpChannel ch, String who, String detail, Throwable ex) {
        if (ch == null || !ch.disconnectDumped.compareAndSet(false, true)) return;
        long now = System.currentTimeMillis();
        StringBuilder sb = new StringBuilder();
        sb.append("===== DIAGNOSTICO DE DESCONEXION (").append(channel).append(") =====\n");
        sb.append("quien cierra: ").append(who).append(" | ").append(detail).append('\n');
        if (ex != null) {
            sb.append("excepcion: ").append(ex.getClass().getName()).append(": ").append(ex.getMessage()).append('\n');
            StackTraceElement[] st = ex.getStackTrace();
            for (int i = 0; i < st.length && i < 6; i++) {
                sb.append("  en ").append(st[i]).append('\n');
            }
        }
        sb.append(String.format(Locale.US, "uptime=%.1fs | RX=%d | TX=%d | lastRx=%.1fs ago | lastTx=%.1fs ago\n",
            (now - ch.openedAtMs) / 1000.0, ch.rxCount, ch.txCount,
            (now - ch.lastRxMs) / 1000.0, (now - ch.lastTxMs) / 1000.0));
        sb.append("crypto: mode=").append(ch.gameCryptoMode)
          .append(" rxState=").append(ch.rxCryptoState)
          .append(" (0=plain,1=AES,2=XOR)\n");
        try {
            if (ch.socket != null) {
                sb.append("socket: closed=").append(ch.socket.isClosed())
                  .append(" connected=").append(ch.socket.isConnected())
                  .append(" inShut=").append(ch.socket.isInputShutdown())
                  .append(" outShut=").append(ch.socket.isOutputShutdown())
                  .append(" local=").append(ch.socket.getLocalSocketAddress())
                  .append(" remote=").append(ch.socket.getRemoteSocketAddress()).append('\n');
            }
        } catch (Exception ignored) {
        }
        int tx1 = 0, tx10 = 0, tx60 = 0, rx10 = 0, rx60 = 0;
        synchronized (ch.ringLock) {
            for (PacketEvent e : ch.ring) {
                long age = now - e.timeMs;
                if (e.tx) {
                    if (age <= 1000) tx1++;
                    if (age <= 10000) tx10++;
                    if (age <= 60000) tx60++;
                } else {
                    if (age <= 10000) rx10++;
                    if (age <= 60000) rx60++;
                }
            }
            sb.append("ritmo: TX(1s=").append(tx1).append(",10s=").append(tx10).append(",60s=").append(tx60)
              .append(") RX(10s=").append(rx10).append(",60s=").append(rx60).append(")\n");
            sb.append("ultimos paquetes (mas antiguo -> mas reciente):\n");
            int skip = Math.max(0, ch.ring.size() - 60);
            int idx = 0;
            for (PacketEvent e : ch.ring) {
                if (idx++ < skip) continue;
                sb.append(String.format(Locale.US, "  -%6.2fs %s 0x%04X (%dB) %s\n",
                    (now - e.timeMs) / 1000.0, e.tx ? "TX" : "RX", e.opcode, e.len, e.hexHead));
            }
        }
        sb.append("===== FIN DIAGNOSTICO DE DESCONEXION =====");
        addLog("DIAG:" + channel, sb.toString());
        scheduleLogPersist(true);
    }

    @PluginMethod
    public void connect(PluginCall call) {
        final String channel = call.getString("channel", "login");
        final String host = call.getString("host", "100.100.143.4");
        final int port = call.getInt("port", 30800);
        final int timeoutMs = call.getInt("timeoutMs", 5500);
        final boolean queueFrames = Boolean.TRUE.equals(call.getBoolean("queueFrames", false));

        addLog("TCP:" + channel, "connect -> " + host + ":" + port + " (timeout=" + timeoutMs + "ms, queueFrames=" + queueFrames + ")");
        closeChannel(channel, false, null);

        executor.execute(() -> {
            Socket sock = new Socket();
            boolean resolved = false;
            try {
                sock.setTcpNoDelay(true);
                sock.setKeepAlive(true);
                sock.connect(new InetSocketAddress(host, port), timeoutMs);

                TcpChannel ch = new TcpChannel();
                ch.socket = sock;
                ch.out = sock.getOutputStream();
                ch.closing = false;
                // Set frameQueueMode BEFORE launching reader loop so 0xA101 is never lost
                ch.frameQueueMode = queueFrames;
                channels.put(channel, ch);

                addLog("TCP:" + channel, "connected OK to " + host + ":" + port);
                JSObject res = new JSObject();
                res.put("connected", true);
                res.put("channel", channel);
                res.put("host", host);
                res.put("port", port);
                resolved = true;
                call.resolve(res);

                runReaderLoop(channel, ch, sock.getInputStream());
            } catch (Exception ex) {
                addLog("TCP:" + channel, "connect ERROR (" + host + ":" + port + "): " + ex.getMessage());
                try {
                    sock.close();
                } catch (Exception ignored) {
                }
                channels.remove(channel);
                if (!resolved) {
                    call.reject("TCP connect failed (" + host + ":" + port + "): " + ex.getMessage(), ex);
                } else {
                    emitErrorAndClose(channel, ex.getMessage());
                }
            }
        });
    }

    private void runReaderLoop(String channel, TcpChannel ch, InputStream in) {
        String closeReason = "EOF del servidor";
        try {
            byte[] buf = new byte[8192];
            ByteArrayOutputStream pending = new ByteArrayOutputStream();
            while (!ch.closing) {
                int read = in.read(buf);
                if (read < 0) {
                    closeReason = "Servidor cerró el socket TCP (EOF)";
                    break;
                }
                if (read > 0) {
                    if (!ch.frameQueueMode && !ch.decryptIncomingFrames) {
                        String b64 = Base64.encodeToString(buf, 0, read, Base64.NO_WRAP);
                        JSObject evt = new JSObject();
                        evt.put("channel", channel);
                        evt.put("dataBase64", b64);
                        notifyListeners("tcpData", evt);
                    } else {
                        pending.write(buf, 0, read);
                        byte[] all = pending.toByteArray();
                        int off = 0;
                        while (off + 2 <= all.length) {
                            int frameLen = (all[off] & 0xFF) | ((all[off + 1] & 0xFF) << 8);
                            if (frameLen < 4 || frameLen > 32768) {
                                addLog("TCP:" + channel, "Resync invalid frameLen=" + frameLen + " off=" + off + " total=" + all.length);
                                off = all.length;
                                break;
                            }
                            if (off + frameLen > all.length) {
                                break;
                            }
                            byte[] rawBody = Arrays.copyOfRange(all, off + 2, off + frameLen);
                            off += frameLen;
                            boolean enqueue;
                            synchronized (ch.readLock) {
                                enqueue = ch.frameQueueMode;
                                if (enqueue) {
                                    ch.frameQueue.offer(rawBody);
                                }
                            }
                            if (!enqueue) {
                                decryptAndEmitFrame(channel, ch, rawBody);
                            }
                        }
                        pending.reset();
                        if (off < all.length) {
                            pending.write(all, off, all.length - off);
                        }
                    }
                }
            }
            if (!ch.closing) {
                ch.streamEndReason = closeReason;
                ch.frameQueue.offer(STREAM_END_SENTINEL);
                addLog("TCP:" + channel, "reader ended: " + closeReason);
                dumpDisconnect(channel, ch, "SERVIDOR (EOF TCP)", closeReason, null);
                closeChannel(channel, true, closeReason);
            }
        } catch (Exception ex) {
            if (!ch.closing) {
                closeReason = ex.getMessage() != null ? ex.getMessage() : "Error de lectura TCP";
                ch.streamEndReason = closeReason;
                ch.frameQueue.offer(STREAM_END_SENTINEL);
                addLog("TCP:" + channel, "reader ERROR: " + closeReason);
                dumpDisconnect(channel, ch, "SERVIDOR/RED (readLoop error)", closeReason, ex);
                emitErrorAndClose(channel, closeReason);
            }
        }
    }

    private void decryptAndEmitFrame(String channel, TcpChannel ch, byte[] rawBody) throws Exception {
        byte[] plainBody;
        synchronized (ch.readLock) {
            PacketCipher activeDec;
            if (ch.rxCryptoState == 2 && ch.xorCipher != null) {
                activeDec = ch.xorCipher;
            } else if (ch.rxCryptoState == 0) {
                activeDec = null;
            } else {
                activeDec = ch.aesDecCipher != null ? ch.aesDecCipher : ch.decCipher;
            }
            plainBody = activeDec != null ? activeDec.process(rawBody) : rawBody;
            if (plainBody.length >= 2) {
                int opcode = (plainBody[0] & 0xFF) | ((plainBody[1] & 0xFF) << 8);
                ringAdd(ch, false, opcode, plainBody);
                if (opcode == 0x010B) {
                    if (plainBody.length >= 18) {
                        byte[] xorSeed = Arrays.copyOfRange(plainBody, 2, 18);
                        ch.xorCipher = new XorTableCipher(xorSeed);
                        ch.rxCryptoState = 2;
                        ch.decCipher = ch.xorCipher;
                        addLog("CRYPTO:" + channel, "RX switched to 4096B XOR on 0x010B seed=" + toHexPreview(xorSeed, 16) + " (TX remains AES-CTR)");
                    } else if (ch.gameCryptoMode == 2 && ch.xorCipher != null) {
                        ch.rxCryptoState = 2;
                        ch.decCipher = ch.xorCipher;
                        addLog("CRYPTO:" + channel, "RX switched to 4096B XOR on 0x010B (TX remains AES-CTR)");
                    } else if (ch.gameCryptoMode == 0 || ch.gameCryptoMode == 1) {
                        ch.rxCryptoState = 0;
                        ch.decCipher = null;
                        addLog("CRYPTO:" + channel, "RX switched to plaintext on 0x010B (mode=" + ch.gameCryptoMode + ")");
                    }
                } else if (opcode == 0x0107) {
                    if (plainBody.length == 18) {
                        byte[] xorSeed = Arrays.copyOfRange(plainBody, 2, 18);
                        ch.xorCipher = new XorTableCipher(xorSeed);
                        ch.rxCryptoState = 2;
                        ch.decCipher = ch.xorCipher;
                        addLog("CRYPTO:" + channel, "RX switched to 4096B XOR on 0x0107(16B) seed=" + toHexPreview(xorSeed, 16));
                    } else if (ch.gameCryptoMode == 0 && !ch.usedAesInGameHandshake) {
                        ch.rxCryptoState = 0;
                        ch.decCipher = null;
                        addLog("CRYPTO:" + channel, "RX switched to plaintext on 0x0107 (mode=0)");
                    } else {
                        ch.rxCryptoState = 1;
                        ch.decCipher = ch.aesDecCipher;
                        addLog("CRYPTO:" + channel, "RX returned to continuous AES-CTR on 0x0107");
                    }
                } else if (!isNoisyWorldOpcode(opcode) || ch.noisyRxLogged < 8) {
                    if (isNoisyWorldOpcode(opcode)) ch.noisyRxLogged++;
                    addLog("RX:" + channel, String.format(Locale.US, "op=0x%04X len=%d hex=%s", opcode, plainBody.length, toHexPreview(plainBody, 24)));
                }
            }
        }
        byte[] framed = framePacket(plainBody);
        JSObject evt = new JSObject();
        evt.put("channel", channel);
        evt.put("dataBase64", Base64.encodeToString(framed, Base64.NO_WRAP));
        notifyListeners("tcpData", evt);
    }

    private byte[] pollFrameOrThrow(TcpChannel ch, long timeoutMs, String waitDesc) throws Exception {
        byte[] frame = ch.frameQueue.poll(timeoutMs, TimeUnit.MILLISECONDS);
        if (frame == null) {
            throw new IOException("Timeout esperando " + waitDesc);
        }
        if (frame == STREAM_END_SENTINEL || frame.length == 0) {
            String reason = ch.streamEndReason != null ? ch.streamEndReason : "Socket cerrado antes de recibir " + waitDesc;
            throw new IOException(reason);
        }
        return frame;
    }

    @PluginMethod
    public void send(PluginCall call) {
        final String channel = call.getString("channel", "login");
        final String dataBase64 = call.getString("dataBase64", "");
        TcpChannel ch = channels.get(channel);
        if (ch == null || ch.socket == null || ch.socket.isClosed()) {
            call.reject("Channel not connected: " + channel);
            return;
        }
        sendExecutor.execute(() -> {
            try {
                byte[] bytes = Base64.decode(dataBase64, Base64.DEFAULT);
                synchronized (ch.writeLock) {
                    ch.out.write(bytes);
                    ch.out.flush();
                }
                call.resolve();
            } catch (Exception ex) {
                addLog("TCP:" + channel, "send ERROR: " + ex.getMessage());
                dumpDisconnect(channel, ch, "FALLO AL ENVIAR (send)", String.valueOf(ex.getMessage()), ex);
                closeChannel(channel, true, ex.getMessage());
                call.reject("TCP send failed: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void disconnect(PluginCall call) {
        final String channel = call.getString("channel", null);
        if (channel == null || channel.isEmpty()) {
            addLog("TCP", "disconnect all channels");
            for (String key : channels.keySet()) {
                closeChannel(key, false, null);
            }
        } else {
            addLog("TCP:" + channel, "disconnect");
            closeChannel(channel, false, null);
        }
        scheduleLogPersist(true);
        call.resolve();
    }

    @PluginMethod
    public void setScreenOrientation(PluginCall call) {
        final String orientation = call.getString("orientation", "landscape");
        final Activity activity = getActivity();
        if (activity == null) {
            call.reject("Activity no disponible");
            return;
        }
        final int requested = "portrait".equalsIgnoreCase(orientation)
            ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
            : ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE;
        activity.runOnUiThread(() -> {
            try {
                activity.setRequestedOrientation(requested);
                call.resolve();
            } catch (Exception ex) {
                call.reject("No se pudo cambiar la orientación: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void doHandshake(PluginCall call) {
        final String channel = call.getString("channel", "login");
        TcpChannel ch = channels.get(channel);
        if (ch == null || ch.socket == null || ch.socket.isClosed()) {
            call.reject("Channel not connected: " + channel);
            return;
        }
        ch.frameQueueMode = true;

        executor.execute(() -> {
            try {
                byte[] hsBody = pollFrameOrThrow(ch, 5500, "0xA101 handshake");
                if (hsBody.length < 5) {
                    throw new IOException("Trama 0xA101 invalida (" + hsBody.length + "B)");
                }
                int op = (hsBody[0] & 0xFF) | ((hsBody[1] & 0xFF) << 8);
                if (op != 0xA101) {
                    throw new IOException("Se esperaba 0xA101, recibido 0x" + Integer.toHexString(op));
                }

                int expLen = hsBody[3] & 0xFF;
                int modLen = hsBody[4] & 0xFF;
                if (expLen == 0) expLen = 64;
                if (modLen == 0) modLen = 128;

                int off = 5;
                boolean fixedLayout = (hsBody.length - off) >= 192;
                byte[] expRaw = Arrays.copyOfRange(hsBody, off, off + (fixedLayout ? 64 : expLen));
                off += (fixedLayout ? 64 : expLen);
                byte[] modRaw = Arrays.copyOfRange(hsBody, off, off + (fixedLayout ? 128 : modLen));

                byte[] expLE = Arrays.copyOf(expRaw, Math.min(expLen, expRaw.length));
                byte[] modLE = Arrays.copyOf(modRaw, Math.min(modLen, modRaw.length));

                byte[] m = new byte[modLE.length];
                new SecureRandom().nextBytes(m);
                m[m.length - 1] &= 0x3F;

                BigInteger mInt = bytesLEToBigInt(m);
                BigInteger eInt = bytesLEToBigInt(expLE);
                BigInteger nInt = bytesLEToBigInt(modLE);
                byte[] encrypted = bigIntToBytesLE(mInt.modPow(eInt, nInt), modLE.length);

                ByteArrayOutputStream resp = new ByteArrayOutputStream();
                resp.write(0x01);
                resp.write(0xA1);
                resp.write(encrypted.length & 0xFF);
                resp.write(encrypted);
                writeFramed(ch, resp.toByteArray());

                Mac mac = Mac.getInstance("HmacSHA256");
                mac.init(new SecretKeySpec(m, "HmacSHA256"));
                byte[] digest = mac.doFinal(modLE);

                ch.aesKey = Arrays.copyOfRange(digest, 0, 16);
                ch.loginIv = Arrays.copyOfRange(digest, 16, 32);
                synchronized (ch.writeLock) {
                    ch.encCipher = new AesCtrLeCipher(ch.aesKey, ch.loginIv);
                }
                synchronized (ch.readLock) {
                    ch.decCipher = new AesCtrLeCipher(ch.aesKey, ch.loginIv);
                }

                addLog("HS:" + channel, "0xA101 RSA-1024 + AES-CTR OK");
                JSObject out = new JSObject();
                out.put("key", Base64.encodeToString(ch.aesKey, Base64.NO_WRAP));
                out.put("iv", Base64.encodeToString(ch.loginIv, Base64.NO_WRAP));
                call.resolve(out);
            } catch (Exception ex) {
                addLog("HS:" + channel, "0xA101 ERROR: " + ex.getMessage());
                call.reject("Handshake failed: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void doLogin(PluginCall call) {
        final String channel = call.getString("channel", "login");
        final String username = call.getString("username", "");
        final String password = call.getString("password", "");
        TcpChannel ch = channels.get(channel);
        if (ch == null || ch.socket == null || ch.socket.isClosed()) {
            call.reject("Channel not connected: " + channel);
            return;
        }
        ch.frameQueueMode = true;

        executor.execute(() -> {
            try {
                ByteArrayOutputStream plain = new ByteArrayOutputStream();
                plain.write(0x02);
                plain.write(0xA1);
                plain.write(fixedLatin1(username, 32));
                plain.write(fixedLatin1(password, 19));

                byte[] encrypted;
                synchronized (ch.writeLock) {
                    encrypted = ch.encCipher != null ? ch.encCipher.process(plain.toByteArray()) : plain.toByteArray();
                }
                writeFramed(ch, encrypted);

                byte[] rawResp = pollFrameOrThrow(ch, 5500, "0xA102 login");
                byte[] dec;
                synchronized (ch.readLock) {
                    dec = ch.decCipher != null ? ch.decCipher.process(rawResp) : rawResp;
                }
                if (dec.length < 3) throw new IOException("Invalid 0xA102 packet length");

                int status = dec[2] & 0xFF;
                long billingId = 0;
                int privilege = 0;
                byte[] sessionKey = new byte[16];
                if (status == 0 && dec.length >= 24) {
                    billingId = (dec[3] & 0xFFL) | ((dec[4] & 0xFFL) << 8) | ((dec[5] & 0xFFL) << 16) | ((dec[6] & 0xFFL) << 24);
                    privilege = dec[7] & 0xFF;
                    System.arraycopy(dec, 8, sessionKey, 0, 16);
                }

                addLog("AUTH:" + channel, "0xA102 status=" + status + " billingId=" + billingId + " priv=" + privilege);
                JSObject out = new JSObject();
                out.put("status", status);
                out.put("billingId", billingId);
                out.put("privilege", privilege);
                out.put("sessionKey", Base64.encodeToString(sessionKey, Base64.NO_WRAP));
                call.resolve(out);
            } catch (Exception ex) {
                addLog("AUTH:" + channel, "0xA102 ERROR: " + ex.getMessage());
                call.reject("Login failed: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void doServerSelect(PluginCall call) {
        final String channel = call.getString("channel", "login");
        final int requestedServerId = call.getInt("serverId", 1);
        final int clientVersion = call.getInt("clientVersion", 0);
        TcpChannel ch = channels.get(channel);
        if (ch == null || ch.socket == null || ch.socket.isClosed()) {
            call.reject("Channel not connected: " + channel);
            return;
        }
        ch.frameQueueMode = true;

        executor.execute(() -> {
            try {
                int selectedId = requestedServerId;
                byte[] maybeList = ch.frameQueue.poll(1200, TimeUnit.MILLISECONDS);
                if (maybeList != null && maybeList != STREAM_END_SENTINEL && maybeList.length > 0) {
                    byte[] decList;
                    synchronized (ch.readLock) {
                        decList = ch.decCipher != null ? ch.decCipher.process(maybeList) : maybeList;
                    }
                    int op = decList.length >= 2 ? ((decList[0] & 0xFF) | ((decList[1] & 0xFF) << 8)) : 0;
                    if (op == 0xA201 && decList.length >= 4 && (decList[2] & 0xFF) > 0) {
                        // Accept serverId = 0 as valid from 0xA201
                        selectedId = decList[3] & 0xFF;
                        addLog("SRV:" + channel, "0xA201 count=" + (decList[2] & 0xFF) + " firstServerId=" + selectedId);
                    }
                }

                ByteArrayOutputStream req = new ByteArrayOutputStream();
                req.write(0x02);
                req.write(0xA2);
                req.write(selectedId & 0xFF);
                req.write(clientVersion & 0xFF);
                req.write((clientVersion >>> 8) & 0xFF);
                req.write((clientVersion >>> 16) & 0xFF);
                req.write((clientVersion >>> 24) & 0xFF);

                byte[] encReq;
                synchronized (ch.writeLock) {
                    encReq = ch.encCipher != null ? ch.encCipher.process(req.toByteArray()) : req.toByteArray();
                }
                writeFramed(ch, encReq);

                byte[] dec = null;
                for (int attempt = 0; attempt < 5; attempt++) {
                    byte[] rawResp = pollFrameOrThrow(ch, 4500, "0xA202 server select");
                    synchronized (ch.readLock) {
                        dec = ch.decCipher != null ? ch.decCipher.process(rawResp) : rawResp;
                    }
                    int op = dec.length >= 2 ? ((dec[0] & 0xFF) | ((dec[1] & 0xFF) << 8)) : 0;
                    if (op == 0xA201) {
                        addLog("SRV:" + channel, "Skipped late 0xA201 while waiting for 0xA202");
                        continue;
                    }
                    break;
                }
                if (dec == null) {
                    throw new IOException("Sin respuesta 0xA202 del servidor");
                }

                int status = dec.length >= 3 ? (dec[2] & 0xFF) : 255;
                String gameIp = "";
                int gamePort = 0;
                if (status == 0 && dec.length >= 7) {
                    gameIp = (dec[3] & 0xFF) + "." + (dec[4] & 0xFF) + "." + (dec[5] & 0xFF) + "." + (dec[6] & 0xFF);
                    if (dec.length == 9) {
                        gamePort = (dec[7] & 0xFF) | ((dec[8] & 0xFF) << 8);
                    }
                }

                addLog("SRV:" + channel, "0xA202 status=" + status + " gameIp=" + gameIp + (gamePort > 0 ? (":" + gamePort) : ""));
                JSObject out = new JSObject();
                out.put("status", status);
                out.put("gameIp", gameIp);
                out.put("gamePort", gamePort);
                call.resolve(out);
            } catch (Exception ex) {
                addLog("SRV:" + channel, "0xA202 ERROR: " + ex.getMessage());
                call.reject("Server select failed: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void doGameHandshake(PluginCall call) {
        final String channel = call.getString("channel", "game");
        final String host = call.getString("host", "100.100.143.4");
        final int port = call.getInt("port", 30810);
        final long billingId = call.getLong("billingId") != null
                ? call.getLong("billingId")
                : (call.getInt("billingId", 0) & 0xFFFFFFFFL);
        final String sessionKeyB64 = call.getString("sessionKey", "");
        final String keyB64 = call.getString("key", null);
        final String ivB64 = call.getString("iv", null);

        addLog("GAME:" + channel, "doGameHandshake -> " + host + ":" + port + " billingId=" + billingId);
        closeChannel(channel, false, null);

        executor.execute(() -> {
            Socket sock = new Socket();
            try {
                sock.setTcpNoDelay(true);
                sock.setKeepAlive(true);
                sock.connect(new InetSocketAddress(host, port), 5500);

                TcpChannel ch = new TcpChannel();
                ch.socket = sock;
                ch.out = sock.getOutputStream();
                ch.closing = false;
                ch.frameQueueMode = true;
                if (keyB64 != null && ivB64 != null) {
                    ch.aesKey = Base64.decode(keyB64, Base64.DEFAULT);
                    ch.loginIv = Base64.decode(ivB64, Base64.DEFAULT);
                }
                channels.put(channel, ch);

                final InputStream in = sock.getInputStream();
                executor.execute(() -> runReaderLoop(channel, ch, in));

                byte[] sk = Base64.decode(sessionKeyB64, Base64.DEFAULT);
                ByteArrayOutputStream req = new ByteArrayOutputStream();
                req.write(0x01);
                req.write(0xA3);
                req.write((int) (billingId & 0xFF));
                req.write((int) ((billingId >>> 8) & 0xFF));
                req.write((int) ((billingId >>> 16) & 0xFF));
                req.write((int) ((billingId >>> 24) & 0xFF));
                req.write(Arrays.copyOf(sk, 16));
                writeFramed(ch, req.toByteArray());

                byte[] rawResp = pollFrameOrThrow(ch, 5500, "0xA301 game handshake");
                byte[] resp = rawResp;
                boolean usedAes = false;
                byte[] gameIv = (ch.aesKey != null && ch.loginIv != null)
                        ? Arrays.copyOf(MessageDigest.getInstance("SHA-256").digest(ch.loginIv), 16)
                        : null;

                int rawOp = rawResp.length >= 2 ? ((rawResp[0] & 0xFF) | ((rawResp[1] & 0xFF) << 8)) : 0;
                if (rawOp != 0xA301 && ch.aesKey != null && gameIv != null) {
                    AesCtrLeCipher testDec = new AesCtrLeCipher(ch.aesKey, gameIv);
                    byte[] candidate = testDec.process(rawResp);
                    int candOp = candidate.length >= 2 ? ((candidate[0] & 0xFF) | ((candidate[1] & 0xFF) << 8)) : 0;
                    if (candOp == 0xA301) {
                        resp = candidate;
                        usedAes = true;
                        ch.usedAesInGameHandshake = true;
                        synchronized (ch.readLock) {
                            ch.aesDecCipher = testDec;
                            ch.decCipher = testDec;
                        }
                        synchronized (ch.writeLock) {
                            ch.encCipher = new AesCtrLeCipher(ch.aesKey, gameIv);
                        }
                        addLog("GAME:" + channel, "0xA301 encrypted with continuous AES-CTR (sync preserved)");
                    }
                } else if (ch.aesKey != null && gameIv != null) {
                    synchronized (ch.writeLock) {
                        ch.encCipher = new AesCtrLeCipher(ch.aesKey, gameIv);
                    }
                    synchronized (ch.readLock) {
                        ch.aesDecCipher = new AesCtrLeCipher(ch.aesKey, gameIv);
                        ch.decCipher = ch.aesDecCipher;
                    }
                }

                if (resp.length < 3) {
                    throw new IOException("Trama 0xA301 invalida (" + resp.length + "B)");
                }
                int status = resp[2] & 0xFF;
                int encMode = resp.length >= 4 ? (resp[3] & 0xFF) : 0;
                ch.gameCryptoMode = encMode;
                ch.rxCryptoState = 1;
                String seedB64 = "";
                if (resp.length >= 20) {
                    byte[] seed16 = Arrays.copyOfRange(resp, 4, 20);
                    seedB64 = Base64.encodeToString(seed16, Base64.NO_WRAP);
                    if (encMode == 2) {
                        ch.xorCipher = new XorTableCipher(seed16);
                    }
                }

                addLog("GAME:" + channel, "0xA301 status=" + status + " encMode=" + encMode + " usedAes=" + usedAes + " tx=AES rx=AES hex=" + toHexPreview(resp, 24));
                JSObject out = new JSObject();
                out.put("status", status);
                out.put("encMode", encMode);
                out.put("seed", seedB64);
                out.put("usedAes", usedAes);
                call.resolve(out);
            } catch (Exception ex) {
                addLog("GAME:" + channel, "0xA301 ERROR: " + ex.getMessage());
                closeChannel(channel, false, null);
                call.reject("Game handshake failed: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void setGameCrypto(PluginCall call) {
        final String channel = call.getString("channel", "game");
        final String keyB64 = call.getString("key", null);
        final String ivB64 = call.getString("iv", null);
        final String seedB64 = call.getString("seed", null);

        TcpChannel ch = channels.get(channel);
        if (ch == null) {
            call.reject("Channel not found: " + channel);
            return;
        }
        try {
            if (seedB64 != null && !seedB64.isEmpty() && ch.xorCipher == null) {
                byte[] seed = Base64.decode(seedB64, Base64.DEFAULT);
                if (seed.length >= 16) {
                    ch.xorCipher = new XorTableCipher(Arrays.copyOf(seed, 16));
                }
            }
            if ((ch.encCipher == null || ch.aesDecCipher == null) && keyB64 != null && ivB64 != null) {
                byte[] key = Base64.decode(keyB64, Base64.DEFAULT);
                byte[] loginIv = Base64.decode(ivB64, Base64.DEFAULT);
                byte[] gameIv = Arrays.copyOf(MessageDigest.getInstance("SHA-256").digest(loginIv), 16);
                synchronized (ch.writeLock) {
                    if (ch.encCipher == null) {
                        ch.encCipher = new AesCtrLeCipher(key, gameIv);
                    }
                }
                synchronized (ch.readLock) {
                    if (ch.aesDecCipher == null) {
                        ch.aesDecCipher = new AesCtrLeCipher(key, gameIv);
                    }
                    ch.decCipher = ch.aesDecCipher;
                }
            }
            synchronized (ch.readLock) {
                ch.rxCryptoState = 1;
                ch.decCipher = ch.aesDecCipher;
                addLog("CRYPTO:" + channel, "setGameCrypto initialized TX=AES-CTR, initial RX=AES-CTR (mode=" + ch.gameCryptoMode + ", hasXorTable=" + (ch.xorCipher != null) + ")");
                // Drain all queued frames atomically BEFORE disabling frameQueueMode so 0x010B/0x0109/0x0101 stay in exact order
                ch.decryptIncomingFrames = true;
                while (true) {
                    byte[] queued = ch.frameQueue.poll();
                    if (queued == null) break;
                    if (queued == STREAM_END_SENTINEL || queued.length == 0) continue;
                    decryptAndEmitFrame(channel, ch, queued);
                }
                ch.frameQueueMode = false;
            }
            if ("game".equals(channel)) {
                startGameHeartbeat(channel, ch);
            }
            call.resolve();
        } catch (Exception ex) {
            addLog("CRYPTO:" + channel, "setGameCrypto ERROR: " + ex.getMessage());
            call.reject("setGameCrypto failed: " + ex.getMessage(), ex);
        }
    }

    private void startGameHeartbeat(final String channel, final TcpChannel ch) {
        if (ch.heartbeatTask != null) {
            ch.heartbeatTask.cancel(false);
        }
        ch.heartbeatTask = heartbeatExecutor.scheduleAtFixedRate(() -> {
            if (ch.closing || channels.get(channel) != ch || ch.socket == null || ch.socket.isClosed()) {
                return;
            }
            sendExecutor.execute(() -> {
                if (ch.closing || channels.get(channel) != ch || ch.socket == null || ch.socket.isClosed()) {
                    return;
                }
                try {
                    byte[] plain = new byte[] { 0x03, 0x00 };
                    synchronized (ch.writeLock) {
                        byte[] body = ch.encCipher != null ? ch.encCipher.process(plain) : plain;
                        byte[] framed = framePacket(body);
                        ch.out.write(framed);
                        ch.out.flush();
                    }
                    ringAdd(ch, true, 0x0003, plain);
                    long upSec = (System.currentTimeMillis() - ch.openedAtMs) / 1000L;
                    addLog("HB:" + channel, "TX 0x0003 keepalive (uptime=" + upSec + "s rx=" + ch.rxCount + " tx=" + ch.txCount + ")");
                } catch (Exception ex) {
                    if (!ch.closing) {
                        addLog("HB:" + channel, "0x0003 ERROR: " + ex.getMessage());
                        dumpDisconnect(channel, ch, "FALLO LATIDO 0x0003", String.valueOf(ex.getMessage()), ex);
                        emitErrorAndClose(channel, ex.getMessage());
                    }
                }
            });
        }, GAME_HEARTBEAT_INTERVAL_SEC, GAME_HEARTBEAT_INTERVAL_SEC, TimeUnit.SECONDS);
    }

    @PluginMethod
    public void sendGamePacket(PluginCall call) {
        final String channel = call.getString("channel", "game");
        final int opcode = call.getInt("opcode", 0);
        final String payloadB64 = call.getString("payload", "");
        TcpChannel ch = channels.get(channel);
        if (ch == null || ch.socket == null || ch.socket.isClosed()) {
            call.reject("Channel not connected: " + channel);
            return;
        }
        sendExecutor.execute(() -> {
            try {
                byte[] payload = (payloadB64 == null || payloadB64.isEmpty()) ? new byte[0] : Base64.decode(payloadB64, Base64.DEFAULT);
                byte[] plain = new byte[2 + payload.length];
                plain[0] = (byte) (opcode & 0xFF);
                plain[1] = (byte) ((opcode >>> 8) & 0xFF);
                System.arraycopy(payload, 0, plain, 2, payload.length);

                synchronized (ch.writeLock) {
                    byte[] body = ch.encCipher != null ? ch.encCipher.process(plain) : plain;
                    byte[] framed = framePacket(body);
                    ch.out.write(framed);
                    ch.out.flush();
                }
                ringAdd(ch, true, opcode, plain);
                if (opcode != 0x0501 || ch.txCount <= 5) {
                    addLog("TX:" + channel, String.format(Locale.US, "op=0x%04X len=%d hex=%s", opcode, plain.length, toHexPreview(plain, 24)));
                }
                call.resolve();
            } catch (Exception ex) {
                addLog("TX:" + channel, "sendGamePacket ERROR (op=0x" + Integer.toHexString(opcode) + "): " + ex.getMessage());
                dumpDisconnect(channel, ch, "FALLO AL ENVIAR 0x" + Integer.toHexString(opcode), String.valueOf(ex.getMessage()), ex);
                closeChannel(channel, true, ex.getMessage());
                call.reject("sendGamePacket failed: " + ex.getMessage(), ex);
            }
        });
    }

    // -------------------------------------------------------------------------
    // Native Diagnostic Log & Export Methods
    // -------------------------------------------------------------------------
    @PluginMethod
    public void appendLog(PluginCall call) {
        String source = call.getString("source", "JS");
        String message = call.getString("message", "");
        if (message != null && !message.isEmpty()) {
            addLog(source, message);
        }
        call.resolve();
    }

    @PluginMethod
    public void getLogs(PluginCall call) {
        scheduleLogPersist(true);
        String text;
        synchronized (logLock) {
            text = joinLogLocked();
        }
        JSObject out = new JSObject();
        out.put("text", text);
        out.put("filePath", getInternalLogFile().getAbsolutePath());
        call.resolve(out);
    }

    @PluginMethod
    public void clearLogs(PluginCall call) {
        synchronized (logLock) {
            logBuffer.clear();
        }
        scheduleLogPersist(true);
        call.resolve();
    }

    @PluginMethod
    public void saveLogToDownloads(PluginCall call) {
        final String filename = sanitizeFilename(call.getString("filename", "shaiya-jeclan-log.txt"));
        final String content = call.getString("content", "");
        executor.execute(() -> {
            try {
                byte[] bytes = content.getBytes(StandardCharsets.UTF_8);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, filename);
                    values.put(MediaStore.Downloads.MIME_TYPE, "text/plain");
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/ShaiyaJeClan");
                    ContentResolver resolver = getContext().getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) throw new IOException("No se pudo crear archivo en Descargas");
                    try (OutputStream os = resolver.openOutputStream(uri)) {
                        if (os == null) throw new IOException("No se pudo abrir flujo de Descargas");
                        os.write(bytes);
                        os.flush();
                    }
                    JSObject out = new JSObject();
                    out.put("saved", true);
                    out.put("path", "Descargas/ShaiyaJeClan/" + filename);
                    call.resolve(out);
                } else {
                    File dir = new File(getContext().getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "ShaiyaJeClan");
                    if (!dir.exists()) dir.mkdirs();
                    File target = new File(dir, filename);
                    try (FileOutputStream fos = new FileOutputStream(target, false)) {
                        fos.write(bytes);
                    }
                    JSObject out = new JSObject();
                    out.put("saved", true);
                    out.put("path", target.getAbsolutePath());
                    call.resolve(out);
                }
            } catch (Exception ex) {
                call.reject("No se pudo guardar log: " + ex.getMessage(), ex);
            }
        });
    }

    @PluginMethod
    public void shareLogFile(PluginCall call) {
        final String filename = sanitizeFilename(call.getString("filename", "shaiya-jeclan-log.txt"));
        final String content = call.getString("content", "");
        try {
            File logsDir = new File(getContext().getCacheDir(), "logs");
            if (!logsDir.exists()) logsDir.mkdirs();
            File target = new File(logsDir, filename);
            try (FileOutputStream fos = new FileOutputStream(target, false)) {
                fos.write(content.getBytes(StandardCharsets.UTF_8));
            }
            Uri uri = FileProvider.getUriForFile(
                getContext(),
                getContext().getPackageName() + ".fileprovider",
                target
            );
            Intent sendIntent = new Intent(Intent.ACTION_SEND);
            sendIntent.setType("text/plain");
            sendIntent.putExtra(Intent.EXTRA_SUBJECT, "Log Shaiya JeClan Mobile");
            sendIntent.putExtra(Intent.EXTRA_STREAM, uri);
            sendIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

            Intent chooser = Intent.createChooser(sendIntent, "Compartir Log .txt");
            chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(chooser);

            JSObject out = new JSObject();
            out.put("shared", true);
            out.put("path", target.getAbsolutePath());
            call.resolve(out);
        } catch (Exception ex) {
            call.reject("No se pudo compartir log: " + ex.getMessage(), ex);
        }
    }

    private static String sanitizeFilename(String raw) {
        String s = (raw == null || raw.trim().isEmpty()) ? "shaiya-jeclan-log.txt" : raw.trim();
        s = s.replaceAll("[^a-zA-Z0-9._-]", "_");
        if (!s.endsWith(".txt")) s = s + ".txt";
        return s;
    }

    private static byte[] framePacket(byte[] body) {
        int totalLen = body.length + 2;
        byte[] framed = new byte[totalLen];
        framed[0] = (byte) (totalLen & 0xFF);
        framed[1] = (byte) ((totalLen >>> 8) & 0xFF);
        System.arraycopy(body, 0, framed, 2, body.length);
        return framed;
    }

    private static void writeFramed(TcpChannel ch, byte[] body) throws IOException {
        byte[] framed = framePacket(body);
        synchronized (ch.writeLock) {
            ch.out.write(framed);
            ch.out.flush();
        }
    }

    private static byte[] fixedLatin1(String str, int len) {
        byte[] raw = str.getBytes(StandardCharsets.ISO_8859_1);
        byte[] out = new byte[len];
        System.arraycopy(raw, 0, out, 0, Math.min(raw.length, Math.max(0, len - 1)));
        return out;
    }

    private static BigInteger bytesLEToBigInt(byte[] le) {
        byte[] be = new byte[le.length];
        for (int i = 0; i < le.length; i++) {
            be[i] = le[le.length - 1 - i];
        }
        return new BigInteger(1, be);
    }

    private static byte[] bigIntToBytesLE(BigInteger val, int len) {
        byte[] be = val.toByteArray();
        byte[] out = new byte[len];
        for (int i = 0; i < len && i < be.length; i++) {
            out[i] = be[be.length - 1 - i];
        }
        return out;
    }

    private void emitErrorAndClose(String channel, String message) {
        JSObject errEvt = new JSObject();
        errEvt.put("channel", channel);
        errEvt.put("message", message);
        notifyListeners("tcpError", errEvt);
        closeChannel(channel, true, message);
    }

    private void closeChannel(String channel, boolean emitClose, String reason) {
        TcpChannel ch = channels.remove(channel);
        if (ch != null) {
            ch.closing = true;
            if (ch.heartbeatTask != null) {
                ch.heartbeatTask.cancel(false);
                ch.heartbeatTask = null;
            }
            if (!emitClose && "game".equals(channel)) {
                dumpDisconnect(channel, ch, "LA APP (closeChannel)", reason != null ? reason : "cierre solicitado", null);
            }
            try {
                if (ch.socket != null) {
                    ch.socket.close();
                }
            } catch (Exception ignored) {
            }
            if (emitClose) {
                JSObject evt = new JSObject();
                evt.put("channel", channel);
                if (reason != null) evt.put("reason", reason);
                notifyListeners("tcpClose", evt);
            }
        }
    }

    @Override
    protected void handleOnDestroy() {
        for (String key : channels.keySet()) {
            closeChannel(key, false, "handleOnDestroy");
        }
        scheduleLogPersist(true);
        heartbeatExecutor.shutdownNow();
        sendExecutor.shutdownNow();
        logWriteExecutor.shutdownNow();
        executor.shutdownNow();
        super.handleOnDestroy();
    }
}
