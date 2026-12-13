// Dependency-free QR code (byte mode, error-correction level M) -> SVG.
// Run manually, output is committed to public/:
//   node scripts/generate-qr.mjs "<text>" public/images/cohort/whatsapp-group-qr.svg
// Not part of the build.
import { writeFileSync } from "node:fs";

const [text, outFile] = process.argv.slice(2);
if (!text || !outFile) {
  console.error('Usage: node scripts/generate-qr.mjs "<text>" <out.svg>');
  process.exit(1);
}

// Level M tables, versions 1..10.
const ECC_PER_BLOCK = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
const NUM_BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
const FORMAT_ECL_M = 0;

const rawDataModules = (ver) => {
  let r = (16 * ver + 128) * ver + 64;
  if (ver >= 2) {
    const n = Math.floor(ver / 7) + 2;
    r -= (25 * n - 10) * n - 55;
    if (ver >= 7) r -= 36;
  }
  return r;
};
const dataCodewords = (ver) => Math.floor(rawDataModules(ver) / 8) - ECC_PER_BLOCK[ver] * NUM_BLOCKS[ver];

// GF(256) arithmetic, polynomial 0x11D.
const gfMul = (x, y) => {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z;
};
const rsDivisor = (degree) => {
  const result = new Array(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = gfMul(result[j], root);
      if (j + 1 < degree) result[j] ^= result[j + 1];
    }
    root = gfMul(root, 0x02);
  }
  return result;
};
const rsRemainder = (data, divisor) => {
  const result = divisor.map(() => 0);
  for (const b of data) {
    const factor = b ^ result.shift();
    result.push(0);
    divisor.forEach((coef, i) => (result[i] ^= gfMul(coef, factor)));
  }
  return result;
};

// 1. Encode data bits.
const bytes = [...new TextEncoder().encode(text)];
let ver = 1;
while (ver <= 10) {
  const countBits = ver <= 9 ? 8 : 16;
  if (4 + countBits + bytes.length * 8 <= dataCodewords(ver) * 8) break;
  ver++;
}
if (ver > 10) throw new Error("Text too long for this encoder (max version 10).");

const bits = [];
const push = (val, len) => {
  for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
};
push(0b0100, 4);
push(bytes.length, ver <= 9 ? 8 : 16);
bytes.forEach((b) => push(b, 8));
const capacity = dataCodewords(ver) * 8;
push(0, Math.min(4, capacity - bits.length));
push(0, (8 - (bits.length % 8)) % 8);
for (let pad = 0xec; bits.length < capacity; pad ^= 0xec ^ 0x11) push(pad, 8);
const data = [];
for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));

// 2. Error correction + interleave.
const numBlocks = NUM_BLOCKS[ver];
const eccLen = ECC_PER_BLOCK[ver];
const rawCodewords = Math.floor(rawDataModules(ver) / 8);
const numShort = numBlocks - (rawCodewords % numBlocks);
const shortLen = Math.floor(rawCodewords / numBlocks);
const divisor = rsDivisor(eccLen);
const blocks = [];
for (let i = 0, k = 0; i < numBlocks; i++) {
  const dat = data.slice(k, k + shortLen - eccLen + (i < numShort ? 0 : 1));
  k += dat.length;
  const ecc = rsRemainder(dat, divisor);
  if (i < numShort) dat.push(0);
  blocks.push(dat.concat(ecc));
}
const codewords = [];
for (let i = 0; i < blocks[0].length; i++) {
  blocks.forEach((blk, j) => {
    if (i !== shortLen - eccLen || j >= numShort) codewords.push(blk[i]);
  });
}

// 3. Build the matrix.
const size = ver * 4 + 17;
const grid = () => Array.from({ length: size }, () => new Array(size).fill(false));
const modules = grid();
const isFunc = grid();
const setF = (x, y, dark) => {
  modules[y][x] = dark;
  isFunc[y][x] = true;
};

for (let i = 0; i < size; i++) {
  setF(6, i, i % 2 === 0);
  setF(i, 6, i % 2 === 0);
}
for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
  for (let dy = -4; dy <= 4; dy++)
    for (let dx = -4; dx <= 4; dx++) {
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      const x = cx + dx, y = cy + dy;
      if (x >= 0 && x < size && y >= 0 && y < size) setF(x, y, d !== 2 && d !== 4);
    }
}
const alignPos = (() => {
  if (ver === 1) return [];
  const n = Math.floor(ver / 7) + 2;
  const step = Math.ceil((ver * 4 + 4) / (n * 2 - 2)) * 2;
  const r = [6];
  for (let pos = size - 7; r.length < n; pos -= step) r.splice(1, 0, pos);
  return r;
})();
alignPos.forEach((ax, i) =>
  alignPos.forEach((ay, j) => {
    const last = alignPos.length - 1;
    if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) setF(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  })
);

const drawFormat = (mask) => {
  const d = (FORMAT_ECL_M << 3) | mask;
  let rem = d;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  const fb = ((d << 10) | rem) ^ 0x5412;
  const bit = (i) => ((fb >>> i) & 1) !== 0;
  for (let i = 0; i <= 5; i++) setF(8, i, bit(i));
  setF(8, 7, bit(6));
  setF(8, 8, bit(7));
  setF(7, 8, bit(8));
  for (let i = 9; i < 15; i++) setF(14 - i, 8, bit(i));
  for (let i = 0; i < 8; i++) setF(size - 1 - i, 8, bit(i));
  for (let i = 8; i < 15; i++) setF(8, size - 15 + i, bit(i));
  setF(8, size - 8, true);
};
drawFormat(0); // reserve

if (ver >= 7) {
  let rem = ver;
  for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
  const vb = (ver << 12) | rem;
  for (let i = 0; i < 18; i++) {
    const b = ((vb >>> i) & 1) !== 0;
    const a = size - 11 + (i % 3), c = Math.floor(i / 3);
    setF(a, c, b);
    setF(c, a, b);
  }
}

let bi = 0;
for (let right = size - 1; right >= 1; right -= 2) {
  if (right === 6) right = 5;
  for (let vert = 0; vert < size; vert++)
    for (let j = 0; j < 2; j++) {
      const x = right - j;
      const upward = ((right + 1) & 2) === 0;
      const y = upward ? size - 1 - vert : vert;
      if (!isFunc[y][x] && bi < codewords.length * 8) {
        modules[y][x] = ((codewords[bi >>> 3] >>> (7 - (bi & 7))) & 1) !== 0;
        bi++;
      }
    }
}

const maskFn = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];
const applyMask = (m) => {
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) if (!isFunc[y][x] && maskFn[m](x, y)) modules[y][x] = !modules[y][x];
};
// Penalty rules 1 (runs), 2 (2x2 blocks) and 4 (balance).
const penalty = () => {
  let p = 0, dark = 0;
  for (let a = 0; a < size; a++) {
    for (const horiz of [true, false]) {
      let run = 1;
      for (let b = 1; b <= size; b++) {
        const same = b < size && (horiz ? modules[a][b] === modules[a][b - 1] : modules[b][a] === modules[b - 1][a]);
        if (same) run++;
        else {
          if (run >= 5) p += run - 2;
          run = 1;
        }
      }
    }
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      if (modules[y][x]) dark++;
      if (x < size - 1 && y < size - 1) {
        const c = modules[y][x];
        if (c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) p += 3;
      }
    }
  p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
  return p;
};
let best = 0, bestP = Infinity;
for (let m = 0; m < 8; m++) {
  applyMask(m);
  drawFormat(m);
  const p = penalty();
  if (p < bestP) [best, bestP] = [m, p];
  applyMask(m); // undo
}
applyMask(best);
drawFormat(best);

// 4. SVG with a 4-module quiet zone.
const q = 4, dim = size + q * 2;
let path = "";
for (let y = 0; y < size; y++)
  for (let x = 0; x < size; x++) if (modules[y][x]) path += `M${x + q} ${y + q}h1v1h-1z`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><path fill="#0b0f19" d="${path}"/></svg>\n`;
writeFileSync(outFile, svg);
console.log(`QR version ${ver}, mask ${best}, ${size}x${size} -> ${outFile}`);
