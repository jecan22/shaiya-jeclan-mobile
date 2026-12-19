import * as THREE from 'three';

export class BinaryReader {
  private view: DataView;
  private bytes: Uint8Array;
  public offset = 0;

  constructor(buffer: ArrayBuffer) {
    this.view = new DataView(buffer);
    this.bytes = new Uint8Array(buffer);
  }

  get byteLength(): number {
    return this.bytes.byteLength;
  }

  readTag(len = 4): string {
    let s = '';
    for (let i = 0; i < len; i++) {
      s += String.fromCharCode(this.bytes[this.offset + i]);
    }
    this.offset += len;
    return s;
  }

  readUint8(): number {
    const v = this.bytes[this.offset];
    this.offset += 1;
    return v;
  }

  readInt8(): number {
    const v = this.view.getInt8(this.offset);
    this.offset += 1;
    return v;
  }

  readUint16(): number {
    const v = this.view.getUint16(this.offset, true);
    this.offset += 2;
    return v;
  }

  readInt32(): number {
    const v = this.view.getInt32(this.offset, true);
    this.offset += 4;
    return v;
  }

  readFloat32(): number {
    const v = this.view.getFloat32(this.offset, true);
    this.offset += 4;
    return v;
  }

  readBytes(len: number): Uint8Array {
    const slice = this.bytes.subarray(this.offset, this.offset + len);
    this.offset += len;
    return slice;
  }

  skip(len: number): void {
    this.offset += len;
  }
}

export function float16ToFloat32(h: number): number {
  const s = (h & 0x8000) >> 15;
  const e = (h & 0x7c00) >> 10;
  const f = h & 0x03ff;
  if (e === 0) {
    return (s ? -1 : 1) * Math.pow(2, -14) * (f / 1024);
  }
  if (e === 0x1f) {
    return f ? NaN : (s ? -1 : 1) * Infinity;
  }
  return (s ? -1 : 1) * Math.pow(2, e - 15) * (1 + f / 1024);
}

export interface DecodedTexture {
  texture: THREE.DataTexture;
  cutout: boolean;
  width: number;
  height: number;
}

/**
 * Decodes Shaiya mobile 16-bit packed texture (6-byte header + w*h*2 bytes):
 * header[0]: fmt (1 = RGBA4444, 0 = RGB565, 255 = none)
 * header[2..3]: width LE u16
 * header[4..5]: height LE u16
 */
export function readShaiya16Texture(
  reader: BinaryReader,
  wrapMode: THREE.Wrapping = THREE.RepeatWrapping,
  allowCutout = true
): DecodedTexture | null {
  const fmt = reader.readUint8();
  reader.skip(1);
  const w = reader.readUint16();
  const h = reader.readUint16();
  if (fmt === 255 || w <= 0 || h <= 0) {
    return null;
  }
  const raw = reader.readBytes(w * h * 2);
  const rgba = new Uint8Array(w * h * 4);
  let zeroAlphaCount = 0;
  let visibleAlphaCount = 0;

  if (fmt === 1) {
    // GL_UNSIGNED_SHORT_4_4_4_4 (LE)
    for (let i = 0; i < w * h; i++) {
      const lo = raw[i * 2];
      const hi = raw[i * 2 + 1];
      const v = lo | (hi << 8);
      const r = ((v >> 12) & 0xf) * 17;
      const g = ((v >> 8) & 0xf) * 17;
      const b = ((v >> 4) & 0xf) * 17;
      const a = (v & 0xf) * 17;
      const o = i * 4;
      rgba[o] = r;
      rgba[o + 1] = g;
      rgba[o + 2] = b;
      rgba[o + 3] = a;
      if (a === 0) zeroAlphaCount++;
      else visibleAlphaCount++;
    }

    // Bleed visible neighbor RGB into 1-px transparent border for foliage/hair cutout textures only
    if (allowCutout && zeroAlphaCount > 0 && visibleAlphaCount > 0) {
      const srcCopy = new Uint8Array(rgba);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          if (srcCopy[idx + 3] !== 0) continue;
          let sr = 0;
          let sg = 0;
          let sb = 0;
          let cnt = 0;
          if (x > 0 && srcCopy[idx - 1] > 0) {
            sr += srcCopy[idx - 4]; sg += srcCopy[idx - 3]; sb += srcCopy[idx - 2]; cnt++;
          }
          if (x + 1 < w && srcCopy[idx + 7] > 0) {
            sr += srcCopy[idx + 4]; sg += srcCopy[idx + 5]; sb += srcCopy[idx + 6]; cnt++;
          }
          if (y > 0 && srcCopy[idx - w * 4 + 3] > 0) {
            const k = idx - w * 4;
            sr += srcCopy[k]; sg += srcCopy[k + 1]; sb += srcCopy[k + 2]; cnt++;
          }
          if (y + 1 < h && srcCopy[idx + w * 4 + 3] > 0) {
            const k = idx + w * 4;
            sr += srcCopy[k]; sg += srcCopy[k + 1]; sb += srcCopy[k + 2]; cnt++;
          }
          if (cnt > 0) {
            rgba[idx] = Math.round(sr / cnt);
            rgba[idx + 1] = Math.round(sg / cnt);
            rgba[idx + 2] = Math.round(sb / cnt);
          }
        }
      }
    }
  } else {
    // GL_UNSIGNED_SHORT_5_6_5 (LE)
    for (let i = 0; i < w * h; i++) {
      const v = raw[i * 2] | (raw[i * 2 + 1] << 8);
      const r5 = (v >> 11) & 0x1f;
      const g6 = (v >> 5) & 0x3f;
      const b5 = v & 0x1f;
      const o = i * 4;
      rgba[o] = (r5 << 3) | (r5 >> 2);
      rgba[o + 1] = (g6 << 2) | (g6 >> 4);
      rgba[o + 2] = (b5 << 3) | (b5 >> 2);
      rgba[o + 3] = 255;
      visibleAlphaCount++;
    }
  }

  const total = w * h;
  const cutout = allowCutout && fmt === 1 && total > 0 && zeroAlphaCount > 0 && visibleAlphaCount > 0;

  const tex = new THREE.DataTexture(rgba, w, h, THREE.RGBAFormat);
  tex.wrapS = wrapMode;
  tex.wrapT = wrapMode;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;

  return { texture: tex, cutout, width: w, height: h };
}
