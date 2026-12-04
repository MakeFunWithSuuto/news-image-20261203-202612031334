// Entry program for make.fun news-image-20261203: the front page for Thursday 3 December 2026.
// Node 22 standard library only, offline, deterministic: checks entry.png against the gate and copies it to /output/entry.png.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;
const PNG_MAGIC = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function buildCrcTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
}

const CRC_TABLE = buildCrcTable();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]!) & 0xff]! ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function readU32BE(buf: Uint8Array, offset: number): number {
  return (
    ((buf[offset]! << 24) |
      (buf[offset + 1]! << 16) |
      (buf[offset + 2]! << 8) |
      buf[offset + 3]!) >>>
    0
  );
}

interface ImageAudit {
  format: 'png' | 'jpeg' | 'unknown';
  width: number;
  height: number;
  issues: string[];
}

function auditPng(buf: Uint8Array): ImageAudit {
  const issues: string[] = [];
  if (buf.length < 33) {
    return { format: 'png', width: 0, height: 0, issues: ['PNG truncated before IHDR'] };
  }
  const width = readU32BE(buf, 16);
  const height = readU32BE(buf, 20);
  if (width < 1 || width > MAX_DIM || height < 1 || height > MAX_DIM) {
    issues.push(`PNG dimensions ${width}x${height} exceed ${MAX_DIM}x${MAX_DIM}`);
  }

  let offset = 8;
  let sawIhdr = false;
  let sawIdat = false;
  let sawIend = false;

  while (offset + 12 <= buf.length) {
    const length = readU32BE(buf, offset);
    const chunkEnd = offset + 12 + length;
    if (chunkEnd > buf.length) {
      issues.push(`PNG chunk at offset ${offset} overflows buffer`);
      break;
    }
    const type = String.fromCharCode(
      buf[offset + 4]!,
      buf[offset + 5]!,
      buf[offset + 6]!,
      buf[offset + 7]!,
    );
    const expectedCrc = readU32BE(buf, offset + 8 + length);
    const actualCrc = crc32(buf.subarray(offset + 4, offset + 8 + length));
    if (expectedCrc !== actualCrc) {
      issues.push(`PNG CRC mismatch in chunk ${type} at offset ${offset}`);
    }
    if (type === 'IHDR') sawIhdr = true;
    if (type === 'IDAT') sawIdat = true;
    if (type === 'IEND') {
      sawIend = true;
      offset = chunkEnd;
      break;
    }
    offset = chunkEnd;
  }

  if (!sawIhdr) issues.push('Missing IHDR chunk');
  if (!sawIdat) issues.push('Missing IDAT chunk');
  if (!sawIend) issues.push('Missing IEND chunk');
  if (sawIend && offset !== buf.length) {
    issues.push(`Trailing bytes after IEND (${buf.length - offset} bytes)`);
  }

  return { format: 'png', width, height, issues };
}

function auditImage(buf: Uint8Array): ImageAudit {
  const issues: string[] = [];
  if (buf.length === 0) {
    return { format: 'unknown', width: 0, height: 0, issues: ['Image file is empty'] };
  }
  if (buf.length > MAX_BYTES) {
    issues.push(`File size ${buf.length} exceeds ${MAX_BYTES} bytes`);
  }
  const isPng = buf.length >= 8 && PNG_MAGIC.every((b, idx) => buf[idx] === b);
  if (isPng) {
    const pngAudit = auditPng(buf);
    return { ...pngAudit, issues: [...issues, ...pngAudit.issues] };
  }
  return { format: 'unknown', width: 0, height: 0, issues: [...issues, 'Unrecognized image header'] };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, 'entry.png');
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const targetPath = join(outDir, 'entry.png');

  const imageBytes = readFileSync(sourcePath);
  const audit = auditImage(imageBytes);
  if (audit.issues.length > 0) {
    // The sealed gate scores a broken file 0, so refuse to write one rather than ship it.
    for (const msg of audit.issues) console.error(`gate: ${msg}`);
    process.exit(1);
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(targetPath, imageBytes);
  console.log(`wrote ${targetPath}: ${audit.width}x${audit.height} ${audit.format}, ${imageBytes.length} bytes`);
}

main();
