// Pure TypeScript Shaiya binary crypto & packet helpers (works in Android WebView & browser without crypto.subtle)

export function concatBytes(...chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return out;
}

export function randomBytes(len: number): Uint8Array {
  const out = new Uint8Array(len);
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(out);
  } else {
    for (let i = 0; i < len; i++) {
      out[i] = Math.floor(Math.random() * 256);
    }
  }
  return out;
}

export class PacketWriter {
  private buf: number[] = [];

  u8(v: number): this {
    this.buf.push(v & 0xff);
    return this;
  }

  u16(v: number): this {
    this.buf.push(v & 0xff, (v >>> 8) & 0xff);
    return this;
  }

  u32(v: number): this {
    this.buf.push(v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff);
    return this;
  }

  i32(v: number): this {
    return this.u32(v | 0);
  }

  f32(v: number): this {
    const ab = new ArrayBuffer(4);
    new DataView(ab).setFloat32(0, v, true);
    const bytes = new Uint8Array(ab);
    for (let i = 0; i < 4; i++) this.buf.push(bytes[i]);
    return this;
  }

  bytes(data: Uint8Array): this {
    for (let i = 0; i < data.length; i++) this.buf.push(data[i]);
    return this;
  }

  fixedString(str: string, length: number): this {
    for (let i = 0; i < length; i++) {
      if (i < str.length && i < length - 1) {
        this.buf.push(str.charCodeAt(i) & 0xff);
      } else {
        this.buf.push(0);
      }
    }
    return this;
  }

  cString(str: string, maxLen = 64): this {
    const encoded = new TextEncoder().encode(str);
    const take = Math.min(encoded.length, maxLen - 1);
    for (let i = 0; i < take; i++) this.buf.push(encoded[i]);
    this.buf.push(0);
    return this;
  }

  toUint8Array(): Uint8Array {
    return new Uint8Array(this.buf);
  }
}

export class PacketReader {
  private offset = 0;
  private view: DataView;
  readonly bytes: Uint8Array;

  constructor(data: Uint8Array) {
    this.bytes = data;
    this.view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  }

  get remaining(): number {
    return this.bytes.length - this.offset;
  }

  get pos(): number {
    return this.offset;
  }

  seek(pos: number): void {
    this.offset = Math.max(0, Math.min(this.bytes.length, pos));
  }

  skip(n: number): void {
    this.offset = Math.min(this.bytes.length, this.offset + n);
  }

  u8(): number {
    if (this.remaining < 1) return 0;
    const v = this.bytes[this.offset];
    this.offset += 1;
    return v;
  }

  u16(): number {
    if (this.remaining < 2) {
      this.offset = this.bytes.length;
      return 0;
    }
    const v = this.view.getUint16(this.offset, true);
    this.offset += 2;
    return v;
  }

  u32(): number {
    if (this.remaining < 4) {
      this.offset = this.bytes.length;
      return 0;
    }
    const v = this.view.getUint32(this.offset, true);
    this.offset += 4;
    return v;
  }

  f32(): number {
    if (this.remaining < 4) {
      this.offset = this.bytes.length;
      return 0;
    }
    const v = this.view.getFloat32(this.offset, true);
    this.offset += 4;
    return v;
  }

  slice(len: number): Uint8Array {
    const actual = Math.min(len, this.remaining);
    const out = this.bytes.slice(this.offset, this.offset + actual);
    this.offset += actual;
    return out;
  }

  fixedString(len: number): string {
    const raw = this.slice(len);
    const zeroIdx = raw.indexOf(0);
    const trimmed = zeroIdx >= 0 ? raw.subarray(0, zeroIdx) : raw;
    return new TextDecoder().decode(trimmed);
  }

  cString(maxLen = 256): string {
    const start = this.offset;
    const limit = Math.min(this.bytes.length, start + maxLen);
    let end = start;
    while (end < limit && this.bytes[end] !== 0) end++;
    const str = new TextDecoder().decode(this.bytes.subarray(start, end));
    this.offset = end < this.bytes.length ? end + 1 : end;
    return str;
  }
}

// -----------------------------------------------------------------------------
// SHA-256 & HMAC-SHA256 (FIPS 180-4)
// -----------------------------------------------------------------------------
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

export function sha256(data: Uint8Array): Uint8Array {
  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const bitLen = data.length * 8;
  const paddedLen = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(data);
  padded[data.length] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  dv.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = dv.getUint32(off + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, h[i], false);
  return out;
}

export function hmacSha256(key: Uint8Array, message: Uint8Array): Uint8Array {
  const blockSize = 64;
  const k = key.length > blockSize ? sha256(key) : key;
  const kPad = new Uint8Array(blockSize);
  kPad.set(k);

  const oKeyPad = new Uint8Array(blockSize);
  const iKeyPad = new Uint8Array(blockSize);
  for (let i = 0; i < blockSize; i++) {
    oKeyPad[i] = kPad[i] ^ 0x5c;
    iKeyPad[i] = kPad[i] ^ 0x36;
  }
  const inner = sha256(concatBytes(iKeyPad, message));
  return sha256(concatBytes(oKeyPad, inner));
}

// -----------------------------------------------------------------------------
// Raw RSA-1024 Little-Endian Modular Exponentiation (BigInt)
// -----------------------------------------------------------------------------
function bytesLEToBigInt(bytes: Uint8Array): bigint {
  let acc = 0n;
  for (let i = bytes.length - 1; i >= 0; i--) {
    acc = (acc << 8n) | BigInt(bytes[i]);
  }
  return acc;
}

function bigIntToBytesLE(val: bigint, len: number): Uint8Array {
  const out = new Uint8Array(len);
  let cur = val;
  for (let i = 0; i < len; i++) {
    out[i] = Number(cur & 0xffn);
    cur >>= 8n;
  }
  return out;
}

function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  if (mod === 1n) return 0n;
  let result = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if ((e & 1n) === 1n) result = (result * b) % mod;
    e >>= 1n;
    b = (b * b) % mod;
  }
  return result;
}

export function rsaEncryptRawLE(
  seedLE: Uint8Array,
  expLE: Uint8Array,
  modLE: Uint8Array
): Uint8Array {
  const n = bytesLEToBigInt(modLE);
  const e = bytesLEToBigInt(expLE);
  let m = bytesLEToBigInt(seedLE);
  if (n > 1n && m >= n) {
    m = m % n;
  }
  const c = modPow(m, e, n);
  return bigIntToBytesLE(c, modLE.length);
}

// -----------------------------------------------------------------------------
// AES-128 Block & CTR Mode (FIPS 197)
// -----------------------------------------------------------------------------
const SBOX = new Uint8Array([
  0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5, 0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
  0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0, 0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0,
  0xb7, 0xfd, 0x93, 0x26, 0x36, 0x3f, 0xf7, 0xcc, 0x34, 0xa5, 0xe5, 0xf1, 0x71, 0xd8, 0x31, 0x15,
  0x04, 0xc7, 0x23, 0xc3, 0x18, 0x96, 0x05, 0x9a, 0x07, 0x12, 0x80, 0xe2, 0xeb, 0x27, 0xb2, 0x75,
  0x09, 0x83, 0x2c, 0x1a, 0x1b, 0x6e, 0x5a, 0xa0, 0x52, 0x3b, 0xd6, 0xb3, 0x29, 0xe3, 0x2f, 0x84,
  0x53, 0xd1, 0x00, 0xed, 0x20, 0xfc, 0xb1, 0x5b, 0x6a, 0xcb, 0xbe, 0x39, 0x4a, 0x4c, 0x58, 0xcf,
  0xd0, 0xef, 0xaa, 0xfb, 0x43, 0x4d, 0x33, 0x85, 0x45, 0xf9, 0x02, 0x7f, 0x50, 0x3c, 0x9f, 0xa8,
  0x51, 0xa3, 0x40, 0x8f, 0x92, 0x9d, 0x38, 0xf5, 0xbc, 0xb6, 0xda, 0x21, 0x10, 0xff, 0xf3, 0xd2,
  0xcd, 0x0c, 0x13, 0xec, 0x5f, 0x97, 0x44, 0x17, 0xc4, 0xa7, 0x7e, 0x3d, 0x64, 0x5d, 0x19, 0x73,
  0x60, 0x81, 0x4f, 0xdc, 0x22, 0x2a, 0x90, 0x88, 0x46, 0xee, 0xb8, 0x14, 0xde, 0x5e, 0x0b, 0xdb,
  0xe0, 0x32, 0x3a, 0x0a, 0x49, 0x06, 0x24, 0x5c, 0xc2, 0xd3, 0xac, 0x62, 0x91, 0x95, 0xe4, 0x79,
  0xe7, 0xc8, 0x37, 0x6d, 0x8d, 0xd5, 0x4e, 0xa9, 0x6c, 0x56, 0xf4, 0xea, 0x65, 0x7a, 0xae, 0x08,
  0xba, 0x78, 0x25, 0x2e, 0x1c, 0xa6, 0xb4, 0xc6, 0xe8, 0xdd, 0x74, 0x1f, 0x4b, 0xbd, 0x8b, 0x8a,
  0x70, 0x3e, 0xb5, 0x66, 0x48, 0x03, 0xf6, 0x0e, 0x61, 0x35, 0x57, 0xb9, 0x86, 0xc1, 0x1d, 0x9e,
  0xe1, 0xf8, 0x98, 0x11, 0x69, 0xd9, 0x8e, 0x94, 0x9b, 0x1e, 0x87, 0xe9, 0xce, 0x55, 0x28, 0xdf,
  0x8c, 0xa1, 0x89, 0x0d, 0xbf, 0xe6, 0x42, 0x68, 0x41, 0x99, 0x2d, 0x0f, 0xb0, 0x54, 0xbb, 0x16,
]);

const RCON = [0x01, 0x02, 0x04, 0x08, 0x10, 0x20, 0x40, 0x80, 0x1b, 0x36];

function xtime(a: number): number {
  return ((a << 1) ^ (a & 0x80 ? 0x1b : 0)) & 0xff;
}

function expandAes128Key(key: Uint8Array): Uint8Array {
  const expanded = new Uint8Array(176);
  expanded.set(key.subarray(0, 16));
  let bytesGenerated = 16;
  let rconIdx = 0;
  const temp = new Uint8Array(4);

  while (bytesGenerated < 176) {
    for (let i = 0; i < 4; i++) temp[i] = expanded[bytesGenerated - 4 + i];
    if (bytesGenerated % 16 === 0) {
      const t = temp[0];
      temp[0] = SBOX[temp[1]] ^ RCON[rconIdx++];
      temp[1] = SBOX[temp[2]];
      temp[2] = SBOX[temp[3]];
      temp[3] = SBOX[t];
    }
    for (let i = 0; i < 4; i++) {
      expanded[bytesGenerated] = expanded[bytesGenerated - 16] ^ temp[i];
      bytesGenerated++;
    }
  }
  return expanded;
}

function aes128EncryptBlock(input: Uint8Array, roundKeys: Uint8Array): Uint8Array {
  const s = new Uint8Array(16);
  for (let i = 0; i < 16; i++) s[i] = input[i] ^ roundKeys[i];

  for (let round = 1; round <= 10; round++) {
    for (let i = 0; i < 16; i++) s[i] = SBOX[s[i]];

    // ShiftRows (column-major)
    let t = s[1]; s[1] = s[5]; s[5] = s[9]; s[9] = s[13]; s[13] = t;
    t = s[2]; s[2] = s[10]; s[10] = t;
    t = s[6]; s[6] = s[14]; s[14] = t;
    t = s[15]; s[15] = s[11]; s[11] = s[7]; s[7] = s[3]; s[3] = t;

    if (round < 10) {
      for (let col = 0; col < 4; col++) {
        const i = col * 4;
        const a0 = s[i], a1 = s[i + 1], a2 = s[i + 2], a3 = s[i + 3];
        const tmp = a0 ^ a1 ^ a2 ^ a3;
        s[i]     = a0 ^ tmp ^ xtime(a0 ^ a1);
        s[i + 1] = a1 ^ tmp ^ xtime(a1 ^ a2);
        s[i + 2] = a2 ^ tmp ^ xtime(a2 ^ a3);
        s[i + 3] = a3 ^ tmp ^ xtime(a3 ^ a0);
      }
    }

    const rkOff = round * 16;
    for (let i = 0; i < 16; i++) s[i] ^= roundKeys[rkOff + i];
  }
  return s;
}

export class Aes128CtrStream {
  private readonly roundKeys: Uint8Array;
  private readonly counter: Uint8Array;
  private keystreamBlock: Uint8Array = new Uint8Array(16);
  private blockOffset = 16;

  constructor(key16: Uint8Array, iv16: Uint8Array) {
    this.roundKeys = expandAes128Key(key16);
    this.counter = new Uint8Array(16);
    this.counter.set(iv16.subarray(0, 16));
  }

  private nextBlock(): void {
    this.keystreamBlock = aes128EncryptBlock(this.counter, this.roundKeys);
    this.blockOffset = 0;
    // Shaiya EP6 AES-128-CTR increments the 128-bit counter in Little-Endian byte order
    for (let i = 0; i < 16; i++) {
      this.counter[i] = (this.counter[i] + 1) & 0xff;
      if (this.counter[i] !== 0) break;
    }
  }

  process(data: Uint8Array): Uint8Array {
    const out = new Uint8Array(data.length);
    for (let i = 0; i < data.length; i++) {
      if (this.blockOffset >= 16) {
        this.nextBlock();
      }
      out[i] = data[i] ^ this.keystreamBlock[this.blockOffset++];
    }
    return out;
  }
}

export class ShaiyaXorCipher {
  private readonly table: Uint8Array;

  constructor(seed16: Uint8Array) {
    this.table = new Uint8Array(4096);
    const seed = seed16.length > 0 ? seed16 : new Uint8Array(16);
    let block = sha256(seed);
    for (let off = 0; off < 4096; off += 32) {
      this.table.set(block, off);
      if (off + 32 < 4096) {
        block = sha256(block.subarray(16, 32));
      }
    }
  }

  process(body: Uint8Array): Uint8Array {
    const len = body.length;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      out[i] = body[i] ^ this.table[(len + i) & 0xfff];
    }
    return out;
  }
}
