#!/usr/bin/env node
// Generates the raster icons and the Open Graph image from SVG (run once; outputs are committed).
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const pub = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const favicon = await readFile(resolve(pub, 'favicon.svg'));
await sharp(favicon).resize(180, 180).png().toFile(resolve(pub, 'apple-touch-icon.png'));

// favicon.ico with a single 32x32 PNG entry
const png32 = await sharp(favicon).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6); header.writeUInt8(32, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14); header.writeUInt32LE(22, 18);
await writeFile(resolve(pub, 'favicon.ico'), Buffer.concat([header, png32]));

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f3efe6"/>
  <rect x="0" y="560" width="1200" height="70" fill="#0f1318"/>
  <text x="80" y="120" font-family="Consolas, 'Courier New', monospace" font-size="24" fill="#a63d07" letter-spacing="2">ENGENHEIRO DE SOFTWARE · BACK-END E FULL STACK</text>
  <text x="80" y="260" font-family="Georgia, 'Times New Roman', serif" font-size="92" font-weight="700" fill="#13161b">Igor de Souza</text>
  <text x="80" y="365" font-family="Georgia, 'Times New Roman', serif" font-size="92" font-weight="700" fill="#13161b">Cardoso</text>
  <rect x="80" y="400" width="120" height="5" fill="#e4570f"/>
  <text x="80" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#3f4550">Node.js, NestJS e TypeScript no dia a dia; Java no open source do Jenkins.</text>
  <text x="80" y="604" font-family="Consolas, 'Courier New', monospace" font-size="22" fill="#ece7dc">igorcardos0.github.io · disponível para contratação</text>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(resolve(pub, 'og.png'));
console.log('[icons] apple-touch-icon.png, favicon.ico, og.png');
