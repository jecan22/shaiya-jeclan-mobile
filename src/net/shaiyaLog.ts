import { Capacitor } from '@capacitor/core';
import { getShaiyaTcpPlugin } from './shaiyaTransport';

const MAX_JS_LOGS = 800;
const jsLogs: string[] = [];
let errorHooksInstalled = false;

function nowTime(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  const ms = String(d.getMilliseconds()).padStart(3, '0');
  return `${hh}:${mm}:${ss}.${ms}`;
}

export function installGlobalErrorHooks(): void {
  if (errorHooksInstalled || typeof window === 'undefined') return;
  errorHooksInstalled = true;
  window.addEventListener('error', (ev) => {
    const loc = ev.filename ? ` @ ${ev.filename}:${ev.lineno}:${ev.colno}` : '';
    logNet('JS_ERR', `${ev.message || 'Unhandled error'}${loc}`);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    const reason =
      ev.reason instanceof Error
        ? `${ev.reason.name}: ${ev.reason.message}`
        : String(ev.reason ?? 'unknown rejection');
    logNet('JS_ERR', `UnhandledRejection: ${reason}`);
  });
}

installGlobalErrorHooks();

export function logNet(source: string, message: string, skipNativeMirror = false): void {
  const line = `[${nowTime()}][${source}] ${message}`;
  jsLogs.push(line);
  if (jsLogs.length > MAX_JS_LOGS) {
    jsLogs.shift();
  }
  if (skipNativeMirror) return;
  const native = getShaiyaTcpPlugin();
  if (native?.appendLog) {
    void native.appendLog({ source, message }).catch(() => {});
  }
}

export function getJsLogsText(): string {
  return jsLogs.join('\n');
}

export async function clearDiagnosticLogs(): Promise<void> {
  jsLogs.length = 0;
  const native = getShaiyaTcpPlugin();
  if (native?.clearLogs) {
    try {
      await native.clearLogs();
    } catch {
      // ignore
    }
  }
}

export async function buildDiagnosticReport(extraContext?: Record<string, unknown>): Promise<string> {
  const headerLines = [
    '================================================================================',
    'SHAIYA JECLAN MOBILE - REPORTE DE DIAGNOSTICO DE RED Y CONEXION',
    `Fecha: ${new Date().toISOString()}`,
    `Plataforma: ${Capacitor.getPlatform()} (nativo=${Capacitor.isNativePlatform()})`,
    `UserAgent: ${typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown'}`,
  ];
  if (extraContext) {
    for (const [k, v] of Object.entries(extraContext)) {
      headerLines.push(`${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`);
    }
  }
  headerLines.push('================================================================================');

  let nativeText = '';
  let nativePath = '';
  const native = getShaiyaTcpPlugin();
  if (native?.getLogs) {
    try {
      const res = await native.getLogs();
      nativeText = res.text || '';
      nativePath = res.filePath || '';
    } catch {
      // ignore
    }
  }

  const sections: string[] = [headerLines.join('\n')];
  if (nativeText) {
    sections.push(`\n--- LOG NATIVO ANDROID (ShaiyaTcpPlugin${nativePath ? ` · ${nativePath}` : ''}) ---\n${nativeText}`);
  }
  sections.push(`\n--- LOG JAVASCRIPT (shaiyaClient) ---\n${jsLogs.join('\n') || '(sin eventos JS)'}`);
  return sections.join('\n');
}

export async function saveDiagnosticLogTxt(
  filename = `shaiya-jeclan-log-${Date.now()}.txt`,
  extraContext?: Record<string, unknown>
): Promise<{ saved: boolean; location: string; content: string }> {
  const content = await buildDiagnosticReport(extraContext);
  const native = getShaiyaTcpPlugin();
  if (native?.saveLogToDownloads) {
    const res = await native.saveLogToDownloads({ filename, content });
    return {
      saved: Boolean(res?.saved ?? true),
      location: res?.path || `Descargas/ShaiyaJeClan/${filename}`,
      content,
    };
  }

  // Browser / PWA download fallback
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { saved: true, location: filename, content };
}

export async function shareDiagnosticLogTxt(
  filename = `shaiya-jeclan-log-${Date.now()}.txt`,
  extraContext?: Record<string, unknown>
): Promise<boolean> {
  const content = await buildDiagnosticReport(extraContext);
  const native = getShaiyaTcpPlugin();
  if (native?.shareLogFile) {
    await native.shareLogFile({ filename, content });
    return true;
  }
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    const file = new File([content], filename, { type: 'text/plain' });
    await navigator.share({ title: 'Log Shaiya JeClan Mobile', files: [file] });
    return true;
  }
  await saveDiagnosticLogTxt(filename, extraContext);
  return true;
}

export async function copyDiagnosticLogTxt(
  extraContext?: Record<string, unknown>
): Promise<string> {
  const content = await buildDiagnosticReport(extraContext);
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(content);
  }
  return content;
}
