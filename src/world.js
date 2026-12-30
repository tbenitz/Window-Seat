import * as T from 'three'
import { createSurfaces } from './world-surfaces.js'
import { aerialMap } from './world-aerial.js'

const { sin, cos, abs, max, min, floor, sqrt, imul } = Math,
  clamp = (x) => max(0, min(1, x)),
  smooth = (x) => ((x = clamp(x)), x * x * (3 - 2 * x)),
  mix = (a, b, t) => a + t * (b - a)
const SEG = 256,
  N = 32,
  step = SEG / N
const center = (d) => 29 * sin(d / 191) + 53 * sin(d / 433 + 1)
const tangent = (d) => (29 / 191) * cos(d / 191) + (53 / 433) * cos(d / 433 + 1)
export function bend(d, z) {
  return center(d - z) - center(d) + tangent(d) * z
}
function prng(seed) {
  return () => (seed = (imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}
function hash(x, y) {
  let n = (imul(x, 374761393) + imul(y, 668265263)) | 0
  n = ((n ^ (n >>> 13)) * 1274126177) | 0
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
function noise(x, y) {
  const i = floor(x),
    j = floor(y),
    s = smooth(x - i),
    t = smooth(y - j)
  return mix(mix(hash(i, j), hash(i + 1, j), s), mix(hash(i, j + 1), hash(i + 1, j + 1), s), t)
}
const swatch = new Map()
const C = (hex) => {
  let c = swatch.get(hex)
  if (!c) {
    c = new T.Color(hex)
    swatch.set(hex, c)
  }
  return c
}
const tint = (hex, k) => C(hex).clone().multiplyScalar(k)
const colors = (a, b, k) => C(a).clone().lerp(C(b), k)
const ground = [
  // mountain relief, tree cover, near-water width, ground, rock, tree, water
  [1.14, 0.83, 64, 0x59693e, 0x796f66, 0x385c40, 0x307c81],
  [0.76, 1, 46, 0x3f6633, 0x696b67, 0x35633d, 0x407570],
  [0.32, 0.66, 0, 0x978142, 0x847666, 0xc96c2e, 0x42747a],
  [1.43, 0.5, 121, 0x74894b, 0x8c8a86, 0x496437, 0x339eab],
  [0.58, 0.31, 0, 0x91a94a, 0x63645e, 0x458047, 0x567b7a],
  [0.79, 0.98, 37, 0x668b38, 0x74725e, 0x498340, 0x328d81],
  [0.72, 0.08, 0, 0xc48e5b, 0xab5530, 0x7e8e4b, 0x778190],
  [0.56, 0.47, 90, 0xd3e0e2, 0xb7bec1, 0xbed0cd, 0xc2d6e1],
  [0.62, 0.28, 9400, 0x828548, 0x8c7f66, 0x55693e, 0x38798c],
  [0.055, 0.085, 0, 0xb4a359, 0x9d8556, 0x718039, 0x718890],
  [0.26, 0.1, 0, 0x686970, 0x736f66, 0x47824b, 0x315360],
  [0.22, 0.12, 0, 0x474a58, 0x736d65, 0x3d7346, 0x27546a],
  [0.24, 0.28, 0, 0x739247, 0x787964, 0x456b37, 0x326376],
  [0.23, 0.05, 0, 0x7b7b74, 0x8c7f72, 0x5e733d, 0x517984],
  [0.48, 0.34, 9400, 0xb3a66d, 0x9b7d57, 0x788148, 0x168fa8],
  [0.27, 0.22, 0, 0x819746, 0x8c8573, 0x4e7c34, 0x436466],
  [1.14, 0.43, 38, 0x756a43, 0x906750, 0x505a32, 0x337477],
  [0.71, 0.71, 250, 0x757449, 0x888171, 0x405f33, 0x307781],
  [0.53, 0.52, 9400, 0xe2cc96, 0x82775c, 0x4d9446, 0x13bdbd],
  [1.01, 0.98, 17, 0x566a38, 0x807763, 0x325b3b, 0x3f777a],
]
const towers = (i) => i === 10 || i === 11,
  urban = (i) => i >= 10 && i <= 13,
  farm = (i) => i === 4 || i === 9 || i === 15
const columns = [
  0, 5, 8.9, 10.5, 13, 16, 19, 22, 26, 31, 38, 46, 55, 65, 76, 88, 101, 116, 132, 150, 170, 195, 225, 260, 297,
  337, 382, 430, 482, 541, 610, 680, 760, 840, 926, 1020, 1120, 1230, 1350, 1480, 1620, 1770, 1940, 2120, 2320,
  2540, 2780, 3050, 3350, 3690, 4100, 4600, 5300, 6500, 8000,
]

class Batch {
  constructor() {
    this.p = []
    this.c = []
    this.uv = []
    this.idx = []
  }
  v(x, y, z, c, u = 0, v = 0) {
    this.p.push(x, y, z)
    this.c.push(c.r, c.g, c.b)
    this.uv.push(u, v)
    return this.p.length / 3 - 1
  }
  tri(a, b, c, k) {
    const i = this.v(...a, k)
    this.v(...b, k)
    this.v(...c, k)
    this.idx.push(i, i + 1, i + 2)
  }
  q(a, b, c, d, k, u = 0, v = 0, W = 1, H = 1) {
    const i = this.v(...a, k, u, v)
    this.v(...b, k, u + W, v)
    this.v(...c, k, u + W, v + H)
    this.v(...d, k, u, v + H)
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  box(x, y, z, w, h, l, k, wall = false, u = 0, v = 0) {
    const a = [x - w / 2, y, z - l / 2],
      b = [x + w / 2, y, z - l / 2],
      c = [x + w / 2, y, z + l / 2],
      d = [x - w / 2, y, z + l / 2]
    const A = [a[0], y + h, a[2]],
      B = [b[0], y + h, b[2]],
      D = [d[0], y + h, d[2]],
      E = [c[0], y + h, c[2]]
    const W = max(1, Math.round(w / 2.46)),
      L = max(1, Math.round(l / 2.46)),
      H = max(1, Math.round(h / 3.3))
    this.q(a, d, D, A, k, u, v, L, H)
    this.q(c, b, B, E, k, u + L, v, L, H)
    this.q(b, a, A, B, k, u, v, W, H)
    this.q(d, c, E, D, k, u + W, v, W, H)
    this.q(A, D, E, B, k, 0, 0, 0.05, 0.05)
  }
  mesh(material, group) {
    if (!this.idx.length) return
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    g.setIndex(this.idx)
    g.computeVertexNormals()
    g.computeBoundingSphere()
    const m = new T.Mesh(g, material)
    group.add(m)
    return m
  }
}
function rowAt(d, side, region, s) {
  const { region: i, nextRegion: j, mix: t } = region
  const a = ground[i],
    b = ground[j],
    seed = s.seed % 7301
  const sh = s.kind === 'plane' ? 17 : 0
  const f = side * seed + d,
    flow = noise(seed, d / 166),
    period = noise(d / 300, seed + 41)
  const width = side > 0 ? mix(a[2], b[2], t) * (0.61 + 0.79 * period) : 0
  const start = sh + 14 + 8 * flow + 4 * sin(d / 64 + seed)
  const end = start + width
  const shore = min(1, width / 15)
  const elevation = mix(a[0], b[0], t) * (s.elevation ?? 1)
  const town = mix(urban(i) ? 1 : 0, urban(j) ? 1 : 0, t)
  const fields = mix(farm(i) ? 1 : 0, farm(j) ? 1 : 0, t)
  const desert = mix(i === 6 ? 1 : 0, j === 6 ? 1 : 0, t)
  const cliff = mix(i === 16 ? 1 : 0, j === 16 ? 1 : 0, t)
  const low = colors(a[3], b[3], t),
    rock = colors(a[4], b[4], t),
    tree = colors(a[5], b[5], t)
  if (s.season === 'spring') low.lerp(C(0x799d40), 0.24 * (1 - town) * (1 - desert))
  if (s.season === 'autumn') low.lerp(C(0xa47936), 0.4 * (1 - town) * (1 - desert))
  const y = [],
    c = []
  for (let k = 0; k < columns.length; k++) {
    const x = columns[k],
      u = side * x + seed * 2
    if (x < 9 + sh) {
      y.push(-0.14)
      c.push(low)
      continue
    }
    const bank = smooth((x - end + 8) / 21),
      inlet = smooth((x - start + 7) / 16)
    const gorge = cliff * bank * smooth((x - end - 9) / 43)
    const plains = smooth((x - 9 - sh) / 11)
    const high = smooth((x - 170 - sh) / 958)
    const n1 = noise(u / 548, f / 480),
      n2 = noise(u / 278, f / 218),
      n3 = noise(u / 107, f / 119),
      n4 = noise(u / 51, f / 63),
      n5 = noise(u / 24, f / 34)
    const reach =
      (1 - town * (1 - smooth((x - 445) / 295))) * (1 - fields * 0.98 * (1 - smooth((x - 178) / 220)))
    const ridge = 1.0 - abs(n1 * 1.35 + n2 * 0.65 - 1)
    const wall = desert * smooth((x - 110) / 208) * smooth((n1 + n2 - 0.93) * 7)
    let hill =
      elevation *
      reach *
      plains *
      (0.28 +
        1.2 * n5 +
        1.3 * n4 +
        smooth((x - 52) / 215) * (20 * n2 + 24 * n3 + 14 * n4 + 6 * n5) +
        high * (239 * ridge * ridge + 111 * n3 + 61 * n2 + 38 * n4 + 23 * n5 - 48) +
        smooth((x - 1150) / 1700) * (329 * n1 + 133 * n2) +
        gorge * (67 + 104 * n3 + 26 * n4) +
        wall * 195)
    hill *= 1 - 0.52 * desert * (1 - wall)
    let h = -0.14 + max(0, hill) * (1 - shore + shore * bank * bank * smooth((x - end + 4) / 74))
    if (shore > 0) h -= shore * (inlet * (1 - bank) * 6.3 + (1 - bank) * smooth((x - 9 - sh) / 10) * 0.94)
    const sun = 0.49 + 0.45 * n4 + 0.22 * n5 + 0.38 * n3
    const mineral = clamp(
      0.16 * (1 - n5) + high * (0.4 + 0.82 * n4) + gorge + 0.65 * desert + 0.55 * (1 - smooth((h + 2.5) / 2.8)),
    )
    const col = low.clone().lerp(rock, mineral).multiplyScalar(sun)
    if (h > 12 && h < 205 && mineral < 0.6) col.lerp(tree, 0.47)
    if (h > 235 && desert < 0.4) col.lerp(C(0x9999a0), 0.35)
    if (x > 2200) col.lerp(C(0x91a0ab), 0.22)
    y.push(h)
    c.push(col)
  }
  return {
    d,
    x: center(d),
    z: 0,
    y,
    c,
    side,
    width,
    start,
    end,
    tree,
    water: colors(a[6], b[6], t),
    density: mix(a[1], b[1], t),
    region: t > 0.5 ? j : i,
    sh,
  }
}
function drawGround(rows, side, deck, water) {
  for (let j = 0; j < rows.length; j++) {
    const r = rows[j],
      stride = columns.length
    for (let k = 0; k < stride; k++) {
      const x = r.x + columns[k] * side
      const n = deck.v(x, r.y[k], r.z, r.c[k], x, -r.d)
      if (j && k) {
        const a = n - stride - 1,
          b = n - stride,
          c = n,
          d = n - 1
        if (side > 0) deck.idx.push(a, b, c, a, c, d)
        else deck.idx.push(a, c, b, a, d, c)
      }
    }
    if (side > 0) {
      const start = r.x + 9 + r.sh,
        end = r.x + min(8000, r.end + 30)
      const a = water.v(start, -2.16, r.z, r.water, start, -r.d),
        b = water.v(end, -2.16, r.z, r.water, end, -r.d)
      if (j) water.idx.push(a - 2, b - 2, b, a - 2, b, a)
    }
  }
}
// Exact elevation on the same two triangles that form the rendered grid.
function altitude(rows, x, z) {
  const j = min(N - 1, max(0, floor(-z / step))),
    a = rows[j],
    b = rows[j + 1]
  let k = 0
  while (k < columns.length - 2 && columns[k + 1] < x) k++
  const tx = clamp((x - columns[k]) / (columns[k + 1] - columns[k])),
    tz = clamp(-z / step - j)
  return tx > tz
    ? a.y[k] + tx * (a.y[k + 1] - a.y[k]) + tz * (b.y[k + 1] - a.y[k + 1])
    : a.y[k] + tz * (b.y[k] - a.y[k]) + tx * (b.y[k + 1] - b.y[k])
}
function tree(batch, x, y, z, h, b, c, detail, r) {
  const sides = detail ? 3 : 2,
    t = r() * 3.14,
    w = h * [0.345, 0.405, 0.75, 0.406, 0.89, 0.54, 2.6, 1.48][b] * (0.8 + r() * 0.4)
  const base = (b % 4) / 4 + 0.0005,
    v = 0.5 - floor(b / 4) * 0.5 + 0.0006
  const root = c.clone().multiplyScalar(b === 6 ? 0.44 : 0.71),
    top = c.clone().multiplyScalar(1.12)
  for (let j = 0; j < sides; j++) {
    const a = t + (j * Math.PI) / sides,
      dx = cos(a) * w * 0.5,
      dz = sin(a) * w * 0.5,
      lean = (r() - 0.5) * w * 0.07
    const i = batch.v(x - dx, y, z - dz, root, base, v)
    batch.v(x + dx, y, z + dz, root, base + 0.249, v)
    batch.v(x + dx + lean, y + h, z + dz, top, base + 0.249, v + 0.4988)
    batch.v(x - dx + lean, y + h, z - dz, top, base, v + 0.4988)
    batch.idx.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
}
function rock(batch, x, y, z, w, c, r) {
  let last, up
  const top = [x + r() * w * 0.1, y + w * (0.3 + r() * 0.54), z + r() * w * 0.1]
  for (let i = 0; i <= 5; i++) {
    const a = i * 1.256637
    const p = [x + cos(a) * w * 0.83, y - w * 0.21, z + sin(a) * w * 0.64]
    const q = [x + cos(a) * w * 0.48, y + w * 0.27, z + sin(a) * w * 0.42]
    if (i > 0) {
      batch.q(last, p, q, up, c)
      batch.tri(q, up, top, c)
    }
    last = p
    up = q
  }
}
function house(B, x, y, z, w, h, l, i, r) {
  const { solid: b, wall: a } = B
  const clay = i === 14 || i === 2,
    alpine = i === 0 || i === 3 || i === 17 || i === 1 || i === 7
  const color = alpine
    ? colors(0x6c4634, 0xc69353, r())
    : clay
      ? colors(0xd3b590, 0xfff6e6, r())
      : colors(0x998476, 0xe1dbcd, r())
  const roof = i === 7 ? C(0xe8f4f8) : clay ? colors(0x864535, 0xbb6630, r()) : colors(0x372e29, 0x736958, r())
  a.box(x, y - 1, z, w, h + 1, l, color, true, floor(r() * 110), floor(r() * 110))
  const p = y + h,
    cap = p + w * (alpine ? 0.42 : i === 4 ? 0.16 : 0.27)
  const a1 = [x - w * 0.59, p, z - l * 0.56],
    a2 = [x - w * 0.59, p, z + l * 0.56],
    b1 = [x + w * 0.59, p, z - l * 0.56],
    b2 = [x + w * 0.59, p, z + l * 0.56],
    e = [x, cap, z - l * 0.56],
    f = [x, cap, z + l * 0.56]
  b.tri(a1, e, b1, color)
  b.tri(b2, f, a2, color)
  b.q(a1, a2, f, e, roof)
  b.q(b2, b1, e, f, roof)
  b.box(x + w * 0.26, p, z + l * 0.26, 0.69, cap - p + 0.51, 0.84, C(0x80523f))
  b.box(x, p - 0.25, z, w * 1.08, 0.31, l * 1.08, roof)
  if (i === 4) b.box(x, p + h * 0.08, z, w * 1.29, 0.17, l * 1.25, C(0x384049))
}
function mill(B, x, y, z, side, r) {
  const b = B.solid,
    h = 25 + r() * 13,
    base = y + h
  b.box(x, y - 0.8, z, 1.2, h + 0.8, 1.2, C(0xc1c2af))
  const a = r() * 6.28,
    c = C(0xe3e0ce)
  for (let i = 0; i < 3; i++) {
    let t = i * 2.0944 + a,
      dy = cos(t),
      dz = sin(t)
    const first = B.rotor.v(x - side * 2.06, base, z, c, base, z)
    B.rotor.v(x - side * 2.06, base + dy * 5 + dz * 1.6, z + dz * 5 - dy * 1.6, c, base, z)
    B.rotor.v(x - side * 2.06, base + dy * 16, z + dz * 16, c, base, z)
    B.rotor.idx.push(first, first + 1, first + 2)
  }
  b.box(x, y + h - 0.72, z, 3.7, 1.7, 1.7, C(0x9fa7a7))
}
function lighthouse(B, x, y, z) {
  const b = B.solid
  for (let i = 0; i < 5; i++) {
    const k = 4 - i * 0.37
    b.box(x, y + i * 2.8, z, k, 2.8, k, C(i % 2 ? 0xa94130 : 0xf3e6cc))
  }
  b.box(x, y + 14, z, 4, 0.46, 4, C(0x45414b))
  B.beacon.box(x, y + 14.4, z, 2.2, 2, 2.2, C(0xffe891))
  b.box(x, y + 16.4, z, 3.5, 0.46, 3.5, C(0x33343c))
}
function district(B, rows, side, r, detail, s) {
  const { solid: b, wall: a, sign: g } = B
  const q = rows[N / 2],
    i = q.region,
    sh = q.sh,
    tall = towers(i),
    industrial = i === 13,
    unit = tall || industrial ? 32 : 16,
    dx = tall || industrial ? 39 : 24
  const rowsX = detail ? 8 : 4
  for (let row = 0; row < rowsX; row++) {
    const offset = sh + 13 + dx * (row + 0.5)
    if (detail) {
      if (row === 0)
        for (let j = 0; j < N; j++) {
          const m = rows[j],
            n = rows[j + 1],
            inner = (7.4 + sh) * side,
            outer = (18 + sh) * side
          B.pave.q(
            [m.x + inner, 0.077, m.z],
            [m.x + outer, 0.077, m.z],
            [n.x + outer, 0.077, n.z],
            [n.x + inner, 0.077, n.z],
            C(0x777779),
            0,
            m.d,
            10.6,
            step,
          )
          b.q(
            [m.x + inner, -0.14, m.z],
            [n.x + inner, -0.14, n.z],
            [n.x + inner, 0.077, n.z],
            [m.x + inner, 0.077, m.z],
            C(0xada698),
          )
        }
      for (let k = 0; k < N; k += 4) {
        const m = rows[k],
          n = rows[k + 4],
          x = side * (offset + dx / 2 - 3.5)
        b.q(
          [m.x + x, -0.085, m.z],
          [m.x + x + 7 * side, -0.085, m.z],
          [n.x + x + 7 * side, -0.085, n.z],
          [n.x + x, -0.085, n.z],
          C(0x414446),
        )
      }
    }
    for (let k = 0; k < SEG / unit; k++) {
      const z = -(k + 0.5) * unit,
        m = rows[floor(-z / step)],
        x = m.x + side * offset
      if (detail && k % 4 === 0) {
        b.q(
          [x - dx / 2, -0.066, z + unit * 0.5 - 3],
          [x + dx / 2, -0.066, z + unit * 0.5 - 3],
          [x + dx / 2, -0.066, z + unit * 0.5 + 3],
          [x - dx / 2, -0.066, z + unit * 0.5 + 3],
          C(0x434543),
        )
      }
      if (!urban(m.region) || r() > s.buildings * 1.19 + 0.05) continue
      const w = (tall || industrial ? 20 : 9) + r() * (tall || industrial ? 10 : 5),
        l = (tall || industrial ? 18 : 7) + r() * (tall || industrial ? 7 : 5)
      if (tall) {
        const h = 9 + floor(pow2(r()) * (row === 0 ? 14 : 37)) * 3 + floor(15 * noise(x / 160, m.d / 188)) * 3
        const color = colors([0x5a656c, 0x65767f, 0x36454b, 0x746a57][floor(r() * 4)], 0xcac0b1, r() * 0.6)
        const u = floor(83 * r()),
          v = floor(102 * r())
        a.box(x, -0.5, z, w, h + 0.5, l, color, true, u, v)
        b.box(x, h - 0.6, z, w + 0.54, 0.82, l + 0.54, C(0x514b4a))
        b.box(x, h, z, w * 0.71, 1.6 + r() * 9, l * 0.75, C(0x7c7877))
        if (r() > 0.64) a.box(x, h + 1, z, w * 0.68, 6 + r() * 29, l * 0.67, color, true, u + 42, v + 2)
        if (!detail) continue
        if (r() < 0.5) b.box(x, h, z, 0.64, 8 + r() * 27, 0.64, C(0x807a71))
        for (let j = 0; j <= 3; j++) {
          const z2 = z + (j / 3 - 0.5) * l
          b.box(x - side * w * 0.5, -0.32, z2, 0.62, h * 0.99, 0.56, C(0x686c6e))
        }
        const neon = i === 11
        const X = x - side * (w / 2 + 0.07)
        if (row < 2) {
          const qx = X - side * 0.41
          for (let j = -1; j <= 1; j++) {
            const p = z + (j * l) / 3,
              h = l / 6,
              choice = (k + j + 12 + row) % 6,
              u = (choice % 2) * 0.5,
              v = 1 - (floor(choice / 2) + 1) / 3
            const A = p - side * h,
              Z = p + side * h
            B.store.q([qx, 0.25, A], [qx, 0.25, Z], [qx, 3.88, Z], [qx, 3.88, A], C(0xffffff), u, v, 0.5, 1 / 3)
            b.box(qx - side * 0.06, 0.16, A, 0.23, 3.8, 0.22, C(0x353236))
          }
          if (row === 0) {
            const sx = qx - side * 2.14
            for (let j = -1; j <= 1; j += 2) {
              const z0 = z + j * l * 0.38
              b.box(sx, 0.09, z0, 0.87, 0.71, 2.6, C(0x684637))
              b.box(sx, 0.72, z0, 0.92, 0.14, 2.66, C(0x956248))
              tree(B.foliage, sx, 0.45, z0, 1.31, 7, C(0x64874e), false, prng(123 + k * 7 + j))
            }
            if (k % 2 === 0)
              for (let j = -1; j <= 1; j += 2) {
                const z0 = z + j * 2.1
                b.box(sx, 0.11, z0, 0.14, 0.85, 0.14, C(0x4c4540))
                b.box(sx, 0.94, z0, 1.19, 0.1, 1.18, C(0xbe8959))
                for (let l of [-1, 1]) {
                  b.box(sx, 0.11, z0 + l * 0.86, 0.41, 0.57, 0.38, C(0x704d3f))
                  b.box(sx, 0.56, z0 + l * 1.02, 0.42, 0.56, 0.11, C(0x84543d))
                }
              }
          }
        }
        b.box(X, 3.9, z, 2.36, 0.67, l + 0.35, C(neon ? 0x1e1a23 : 0x9b5e39))
        b.box(X + side * 0.13, 0.04, z, 2, 0.18, l + 0.34, C(0x9d999a))
        if (neon || r() < 0.74) {
          for (let j = 0; j < (neon ? 3 : 1); j++) {
            const choice = floor(r() * 16),
              uu = (choice % 2) * 0.5,
              vv = 1 - (floor(choice / 2) + 1) * 0.125
            const y = 4.7 + j * (5 + 6 * r()),
              wid = min(13, l * (0.4 + r() * 0.48)),
              hh = wid * 0.25
            if (y + hh >= h) break
            const U = X - side * (0.82 + 0.04 * j),
              Z = z + (r() - 0.5) * (l - wid)
            g.q(
              [U, y, Z - (side * wid) / 2],
              [U, y, Z + (side * wid) / 2],
              [U, y + hh, Z + (side * wid) / 2],
              [U, y + hh, Z - (side * wid) / 2],
              C(0xffffff),
              uu,
              vv,
              0.5,
              0.125,
            )
          }
        }
        if (neon) {
          for (let j = 0; j < 3; j++) {
            const z2 = z + l * (0.5 - j * 0.5),
              X2 = X - side * 0.55
            g.q(
              [X2, 0.6, z2],
              [X2, 0.6, z2 + side * 0.22],
              [X2, h - 1, z2 + side * 0.22],
              [X2, h - 1, z2],
              C(0xffffff),
              0.08,
              0.38,
              0.002,
              0.001,
            )
          }
        }
      } else if (industrial) {
        const h = 5 + r() * 7
        b.box(x, -0.5, z, w, h, l, colors(0x675b50, 0x9e9f9d, r()))
        a.box(x, h - 0.6, z, w + 0.18, 2.2, l + 0.18, C(0x565956), true)
        b.box(x, h + 1.5, z, w + 1, 0.5, l + 1, C(0x7c7d7b))
        if (r() > 0.62) {
          for (let j = 0; j < 6; j++)
            b.box(x + w * 0.33, h + 2 + j * 4, z, 2.15, 4, 2.15, C(j % 2 ? 0xa34733 : 0xe5ddc8))
        }
        if (detail)
          for (let j = 0; j < 4; j++)
            b.box(x - side * (w / 2 + 2), 0, z - l * 0.36 + j * 4, 3, 2.8, 3.6, colors(0xa54431, 0x376381, r()))
      } else {
        house(B, x, -0.11, z, w, 3.4 + (r() < 0.5 ? 3.2 : 0), l, i, r)
        if (detail) {
          b.box(x - side * (w * 0.5 + 1.9), -0.2, z + 2, 3.5, 0.15, 4, C(0xb2ad97))
          if (r() < s.forest)
            tree(
              B.foliage,
              x - side * (w * 0.5 + 2.6),
              -0.35,
              z - 3,
              5 + r() * 4,
              2,
              tint(0x739143, 1.37),
              false,
              r,
            )
        }
      }
    }
  }
}
function pow2(x) {
  return x * x
}
function farmstead(B, rows, side, r, q, s) {
  const i = q.region
  for (let k = 0; k < 3; k++) {
    let a = 14 + q.sh + 57 * k
    for (let j = 0; j < 4; j++) {
      let z = -j * 64 - 31,
        local = rows[j * 8 + 4]
      let color = colors(i === 4 ? 0x75a64c : 0xc3a35c, 0x557d39, r())
      for (let h = 0; h < 4; h++) {
        const p = rows[j * 8 + h * 2],
          end = rows[j * 8 + h * 2 + 2],
          x = a + 54
        B.solid.q(
          [p.x + side * a, altitude(rows, a, p.z) + 0.13, p.z],
          [p.x + side * x, altitude(rows, x, p.z) + 0.13, p.z],
          [end.x + side * x, altitude(rows, x, end.z) + 0.13, end.z],
          [end.x + side * a, altitude(rows, a, end.z) + 0.13, end.z],
          color,
        )
      }
      if (r() < 0.26 * s.buildings) {
        const x = local.x + side * (a + 24)
        house(B, x, 0.25, z, 13, 4, 17, i, r)
        if (i === 9) B.solid.box(x + 12, 0, z + 2, 5, 11, 5, C(0xa7a298))
      }
      if (i === 9 && r() < 0.18) mill(B, local.x + side * (a + 14), 0, z - 14, side, r)
      if (i === 15 || i === 4) {
        for (let u = 0; u < 3; u++) {
          let x = a + 10 + u * 17
          tree(
            B.foliage,
            local.x + side * x,
            altitude(rows, x, z) - 0.18,
            z - 27,
            2 + r() * 2.5,
            7,
            tint(q.tree, 1.39),
            false,
            r,
          )
        }
      }
    }
  }
}
function fallingWater(B, rows, side, r) {
  const m = rows[16],
    x0 = m.end + 57,
    top = altitude(rows, x0, m.z),
    low = m.end - 2
  if (top < 10 || m.width < 12 || m.width > 600) return
  let prev
  for (let j = 0; j <= 20; j++) {
    const t = j / 20,
      d = m.z + sin(t * 5) * 5,
      X = m.x + side * mix(x0, low, t),
      Y = altitude(rows, mix(x0, low, t), d)
    const y = max(-2.13, Y + 0.65, top * (1 - t * t * 1.25)),
      w = 1.9 + t * 3 + 0.62 * sin(12 * t)
    const p = [X, y, d - w],
      q = [X, y, d + w]
    if (prev) B.foam.q(prev[0], prev[1], q, p, C(0xffffff), 0, j * 0.24, 1, 0.24)
    prev = [p, q]
  }
}
function spillway(B, m, r) {
  const bank = m.x + m.end,
    z = m.z,
    tall = m.region === 16
  const H = (tall ? 19 : 12) + r() * 6,
    W = 2.4 + r() * 1.4
  const stone = tall ? 0xb38d69 : 0x81907d,
    ledge = bank + 1.75
  // Fracture the bluff into layered buttresses with a recessed shelf for
  // the falling water. Keep the foot below the waterline.
  for (let k = -5; k <= 5; k++) {
    let dist = Math.abs(k),
      h = H + (dist < 2 ? -0.24 : 3 + r() * 4) - Math.max(0, dist - 3) * 4
    let Z = z + k * 3.5,
      rockX = bank + (dist < 2 ? 2.2 : 0.45) + r() * 0.55
    let y0 = -4.2
    const scatter = prng(12987 + k)
    let last
    for (let j = 1; j <= 5; j++) {
      const y = -4.2 + ((h + 4.2) * j) / 5,
        ridge = rockX + r() * 0.82 + (j / 5) * 0.28
      const shade = tint(stone, 0.83 + r() * 0.69),
        ledge = dist > 1 ? ridge - 4.2 * (1 - j / 5) - scatter() * 1.34 : ridge
      const ring = [
        [ledge, y, Z - 2.57],
        [ledge - 0.8 - scatter(), y - 0.5 + scatter(), Z + 0.56],
        [ledge + 0.78, y + 0.26, Z + 2.62],
        [ridge + 15, y - 0.31, Z + 2.53],
        [ridge + 14, y - 0.43, Z - 2.79],
      ]
      if (!last) last = ring.map((a) => [a[0] - 1, y0, a[2]])
      for (let f = 0; f < 5; f++) {
        let g = (f + 1) % 5
        B.land.q(last[f], last[g], ring[g], ring[f], shade, 2 * k + f * 3, j * 4, 3, 4)
      }
      if (j === 5) for (let f = 1; f < 4; f++) B.solid.tri(ring[0], ring[f], ring[f + 1], shade)
      if (dist >= 2 && j < 5) {
        rock(B.solid, ledge - 0.5, y - 2, Z - 1, 1.3 + scatter() * 3, shade, scatter)
        if (scatter() < 0.56)
          tree(B.foliage, ledge - 1.2, y - 1, Z, 1.3 + scatter(), 7, tint(0x73934e, 1.42), false, scatter)
      }
      last = ring
      y0 = y
    }
    if (dist >= 2) {
      tree(B.foliage, rockX + 2.4, h - 0.28, Z, 5 + r() * 5, +!!(k % 2), tint(0x385c38, 1.48), false, r)
      for (let j = 0; j < 3; j++)
        rock(B.solid, rockX - 2 + r() * 2, -2.5, Z + r() * 4, 1.8 + r() * 3, tint(stone, 0.6 + r() * 0.38), r)
    }
  }
  for (let strand = -1; strand <= 1; strand++) {
    let last
    for (let j = 0; j <= 18; j++) {
      const t = j / 18,
        dy = (H + 2.32) * t * t,
        x = ledge - 1.4 - 4.9 * t - 0.39 * Math.abs(strand)
      const mid = z + strand * (W * 0.72 + 0.87 * t) + Math.sin(t * 10 + strand * 3) * 0.23
      const w = (strand === 0 ? W * 0.78 : W * 0.34) * (0.8 + t * 0.48)
      const a = [x, H - dy, mid - w],
        b = [x - 0.28, H - dy, mid + w]
      if (last) B.fall.q(last[0], last[1], b, a, C(0xffffff), 0, (j - 1) * 0.165, 1, 0.165)
      last = [a, b]
    }
  }
  const toe = ledge - 6.21
  B.fall.q(
    [ledge + 3, H, z - W],
    [ledge + 3, H, z + W],
    [ledge - 1.45, H, z + W],
    [ledge - 1.45, H, z - W],
    C(0xffffff),
  )
  for (let j = 0; j < 12; j++) {
    const x = toe + r() * 3.8 - 1.7,
      v = z + r() * W * 2 - W
    B.foam.q(
      [x, -2.12, v - 2],
      [x, -2.12, v + 2],
      [x - 0.35, -1.14 + r(), v + 1.07],
      [x - 0.35, -0.92 + r(), v - 1.07],
      C(0xffffff),
    )
  }
  B.foam.q(
    [toe + 3, -2.085, z - W * 1.81],
    [toe + 3, -2.085, z + W * 1.81],
    [toe - 5, -2.085, z + W * 2],
    [toe - 5, -2.085, z - W * 2],
    C(0xffffff),
  )
}
function* scenery(B, rows, side, index, detail, s) {
  const r = prng(imul(index + 15, 0x9e3779b9) + s.seed + side * 491),
    q = rows[N / 2],
    i = q.region
  const cascade =
    side === 1 && detail && (i === 1 || i === 16) && (index === 0 || hash(index, s.seed) < 0.55)
      ? rows[index === 0 ? 3 : 10 + floor(hash(s.seed, index) * 11)]
      : null
  const city = urban(i),
    fields = farm(i),
    desert = i === 6,
    palm = i === 5 || i === 18 || i === 14
  if (city) {
    district(B, rows, side, r, detail, s)
    yield
  }
  if (fields && detail) farmstead(B, rows, side, r, q, s)
  if (!city && !fields && detail) {
    if (side === 1 && (i === 8 || i === 14 || i === 18) && (index === 0 || r() < 0.38)) {
      const u = 13 + q.sh
      lighthouse(B, q.x + u, altitude(rows, u, q.z) - 1, q.z)
    }
    if (i === 0 && r() < 0.31) fallingWater(B, rows, side, r)
    if (cascade && cascade.width > 13 && cascade.width < 480) spillway(B, cascade, prng(s.seed + index))
    if (i !== 19 && r() < (i === 3 || i === 17 || i === 14 ? 0.79 : 0.29) * s.buildings) {
      const x = q.width > 420 ? 13 + q.sh : q.end + 19
      const h = altitude(rows, x, q.z)
      if (h > -1) house(B, q.x + side * x, h - 1.2, q.z, 10, 5.8, 12, i, r)
    }
    if (side === 1 && (i === 17 || i === 18 || i === 14 || i === 8)) {
      const a = q.x + q.start - 6,
        w = 7 + 23 * r()
      B.solid.box(a + w * 0.5, -1.97, q.z, w, 0.21, 2, C(0x805f42))
      for (let j = 0; j <= w; j += 3)
        for (let d of [-1, 1]) B.solid.box(a + j, -2.43, q.z + d, 0.2, 1.18, 0.2, C(0x62452e))
      if (r() < 0.8) {
        const X = a + w + 6,
          Z = q.z - 5
        B.solid.box(X, -2.45, Z, 4.8, 1, 2.3, C(0xe5dbbd))
        B.solid.box(X, -2, Z, 0.13, 8, 0.13, C(0x574532))
        B.solid.tri([X, -0.68, Z], [X, 5.66, Z], [X + 3, -0.68, Z], C(0xf3ede5))
      }
    }
  }
  const aux = prng(s.seed + index * 213 + side * 991)
  const quality = [0.6, 1, 1.32, 1.56][s.quality] || 1
  const count = (detail ? 1160 : 370) * quality * s.forest
  for (let j = 0; j < count; j++) {
    if (j % 250 === 249) yield
    const z = -r() * SEG,
      m = rows[floor(-z / step)],
      u = r(),
      x = m.sh + 10 + u * 566 + pow2(u) * 142
    if ((city && x < 340) || (fields && x < 192) || (x > 180 && desert)) continue
    const h = altitude(rows, x, z)
    if (h < -0.91 || h > 285) continue
    const X = center(m.d + m.z - z) + side * x
    let density = m.density
    if (x < m.start + 2 && m.width > 5 && i !== 1 && i !== 5 && i !== 19) density *= 0.33
    if (index === 0 && z > -35 && x < 32 && i === 0 && side > 0) continue
    if (cascade && x < cascade.end + 23 && abs(z - cascade.z) < 25) continue
    if (r() > density * (0.59 + noise(X / 54, (m.d + s.seed) / 51))) continue
    let H = (7 + r() * 13) * (1 + min(0.62, x / 530)),
      b = +(r() > 0.53)
    if (palm) {
      b = r() < (i === 5 ? 0.31 : 0.88) ? 4 : 2
      H *= 0.77
    } else if (desert) {
      b = 5
      H *= 0.32
    } else if (i === 2 || fields || city) {
      b = r() > 0.58 ? 3 : 2
      H *= 0.81
    } else if (r() < 0.19 && i !== 7) {
      b = 3
      H *= 0.85
    }
    if (x < 23) H *= 0.71
    const near = x < 42 && detail
    let col = m.tree.clone()
    if (b === 3 || b === 2) {
      if (s.season === 'autumn' || i === 2) col = colors(0xca4922, 0xffc636, r())
      else if (s.season === 'spring') col = colors(0xb3d25d, 0x70a735, r())
      else col.lerp(C(0xa0af49), 0.53)
    }
    col.multiplyScalar((0.84 + r() * 0.88) * (h > 79 ? 1.27 : 1.49))
    tree(B.foliage, X, h - max(0.37, 0.062 * H), z, H, b, col, near, r)
    if (detail && s.quality !== 0 && side === 1 && m.width > 14 && x > m.end && x < m.end + 55 && h < 14) {
      tree(B.reflection, X, h - max(0.37, 0.062 * H), z, H, b, col, false, aux)
    }
    if (detail && x < 152 && s.quality > 0 && z < -4 && z > -252) {
      const w = H * 0.26,
        span = H * 0.24
      B.contact.q(
        ...[
          [-w, -span],
          [-w, span],
          [w, span],
          [w, -span],
        ].map(([a, c]) => [X + side * a, altitude(rows, x + a, z + c) + 0.084, z + c]),
        C(0xffffff),
      )
    }
    if (near && b < 4) {
      const shade = C(0x5e4532),
        a = H * 0.013
      B.solid.box(X, h - 0.72, z, a, H * 0.39, a, shade)
      for (let k = 0; k < 4; k++) {
        const t = k * 1.57 + r(),
          v = h + H * (0.23 + r() * 0.16)
        B.solid.tri(
          [X - a, v, z],
          [X + a, v + 0.15, z],
          [X + cos(t) * H * 0.14, v + r() * 2, z + sin(t) * H * 0.14],
          shade,
        )
      }
    }
  }
  if (!detail || city) return
  if (!desert && s.quality > 0) {
    const spring = s.season === 'spring',
      autumn = s.season === 'autumn'
    const stems = [0x53632d, 0x77833d, 0x90904d, 0x495e31, 0x707437]
    for (let k = 0; k < 405 * quality; k++) {
      if (k % 160 === 159) yield
      const z = -aux() * SEG,
        m = rows[floor(-z / step)],
        x = 7.55 + m.sh + aux() * 7.9,
        X = center(m.d + m.z - z) + side * x
      const Y = altitude(rows, x, z) - 0.048
      if (Y < -0.94) continue
      const col = tint(autumn ? 0x927132 : stems[floor(aux() * 5)], 1.1 + aux() * 0.85)
      const h = 0.27 + 0.59 * aux(),
        wind = (aux() - 0.43) * 0.34
      for (let j = 0; j < 7; j++) {
        const t = aux() * 6.28,
          a = sin(t),
          b = cos(t),
          dx = 0.11 * a,
          dz = 0.11 * b,
          X0 = X + dx,
          Y0 = Y + h * (0.5 + aux() * 0.6),
          Z0 = z + dz
        const p = [X0 + 0.28 * a + wind, Y0, Z0 + 0.28 * b]
        B.solid.tri([X0 - b * 0.031, Y, Z0 + a * 0.031], [X0 + b * 0.031, Y, Z0 - a * 0.031], p, col)
        if (j === 0 && aux() < (spring ? 0.53 : 0.13)) {
          const blossom = C(aux() > 0.45 ? 0xe9bd51 : 0xd5ccc5)
          B.solid.tri(
            p,
            [p[0] - 0.038, Y0 + 0.083, p[2] + 0.056],
            [p[0] + 0.069, Y0 + 0.085, p[2] - 0.045],
            blossom,
          )
        }
      }
    }
  }
  const n = 344 * quality
  for (let j = 0; j < n; j++) {
    const z = -r() * SEG,
      m = rows[floor(-z / step)],
      x = 8 + m.sh + r() * (5 + 9 * r()),
      X = center(m.d + m.z - z) + side * x
    const y = altitude(rows, x, z)
    if (y < -2.12) continue
    if (j < 39) {
      const k = 0.18 + pow2(r()) * (desert ? 4 : 1.68)
      rock(B.solid, X, y - 0.1, z, k, tint(ground[i][4], 0.62 + r() * 0.76), r)
    } else if (y > -1.65 && !desert) {
      const b = r() > 0.85 ? 7 : 6
      const h = b === 7 ? 0.42 + r() * 1.09 : 0.31 + r() * 0.59
      tree(
        B.foliage,
        X,
        y - 0.11,
        z,
        h,
        b,
        tint(s.season === 'autumn' ? 0xb59c56 : b === 7 ? ground[i][5] : ground[i][3], 1.36 + r() * 0.75),
        false,
        r,
      )
    }
  }
}
function regionLookup(s, d) {
  const i = s.region,
    j = s.nextRegion ?? i
  if (i === j || !(s.span > 0) || !s.route || s.route.length < 2)
    return { region: i, nextRegion: j, mix: s.mix || 0 }
  const span = s.duration ? (s.duration * 60) / s.route.length : s.span
  const len = max(530, span * (s.kind === 'plane' ? max(80, s.speed) : s.kind === 'train' ? 27 : 21))
  const offset = (d - s.distance) / len,
    cur = s.routeClock / span
  const v = Math.min(1.9999, max(-0.999, cur + offset))
  const n = s.route.length,
    idx = s.routeIdx || 0,
    k = floor(v),
    mixv = smooth((v - k - 0.61) / 0.39)
  if (s.route[idx] !== i) return { region: i, nextRegion: j, mix: s.mix || 0 }
  if (k === 0) return { region: i, nextRegion: j, mix: mixv }
  if (k < 0) return { region: s.route[(idx + n - 1) % n], nextRegion: i, mix: mixv }
  return { region: j, nextRegion: s.route[(idx + 2) % n], mix: mixv }
}
function* section(idx, tier, s, mats, borders) {
  const base = idx * SEG,
    G = new T.Group(),
    stride = tier > 1 ? 8 : 1
  const B = {}
  for (let key in mats) B[key] = new Batch()
  const regs = Array.from({ length: N + 1 }, (_, j) => {
    if (j > 0 && j < N) return regionLookup(s, base + j * step)
    const n = idx + (j === 0 ? 0 : 1)
    if (!borders.has(n)) borders.set(n, regionLookup(s, n * SEG))
    return borders.get(n)
  })
  for (let side of [-1, 1]) {
    const rows = []
    for (let k = 0; k <= N; k += stride) {
      const row = rowAt(base + k * step, side, regs[k], s)
      row.z = -k * step
      rows.push(row)
    }
    drawGround(tier === 1 ? rows.filter((_, k) => !(k % 2)) : rows, side, B.land, B.water)
    yield
    if (tier < 2) {
      yield* scenery(B, rows, side, idx, tier === 0, s)
      yield
    }
  }
  for (let key in B) {
    if (key === 'water' && regs.every((r) => !ground[r.region][2] && !ground[r.nextRegion][2])) continue
    if (B[key].mesh(mats[key], G)) yield
  }
  G.matrixAutoUpdate = false
  return { G, tier }
}
function finish(generator) {
  let result
  do {
    result = generator.next()
  } while (!result.done)
  return result.value
}
// A small migrating flock. The leader follows an independent path while
// each wing has a shoulder and tip so silhouettes articulate as they bank.
function flock(scene) {
  const count = 11,
    geometry = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array(count * 7 * 9), 3)
  geometry.setAttribute('position', position)
  position.setUsage(T.DynamicDrawUsage)
  const material = new T.MeshBasicMaterial({ color: 0x353c43, side: T.DoubleSide })
  const mesh = new T.Mesh(geometry, material)
  mesh.frustumCulled = false
  scene.add(mesh)
  function update(s) {
    const z = ((((s.distance + 7.4 * s.t + 346) % 790) + 790) % 790) - 395
    mesh.visible = s.altitude < 94 && s.day > 0.12 && abs(z) < 348 && !urban(s.region) && s.tunnel < 0.03
    if (!mesh.visible) return
    const x = bend(s.distance, z) + 49 + sin(s.t * 0.21) * 13
    mesh.position.set(x, s.region === 16 ? 28 : 14 + 5 * sin(s.t * 0.25), z)
    let index = 0
    function v(a, b, c) {
      position.setXYZ(index++, a, b, c)
    }
    for (let i = 0; i < count; i++) {
      const wing = i % 2 ? -1 : 1,
        p = wing * i * 1.43,
        h = sin(i * 17 + s.t * 0.4) * 2.41,
        d = -i * 1.72 + sin(i * 18)
      const flap = sin(s.t * 8.4 + i * 7) * (0.2 + 0.38 * pow2(sin(s.t * 0.43 + i * 2.8)))
      v(p - 0.21, h, d - 0.53)
      v(p + 0.21, h, d - 0.53)
      v(p, h, d + 0.61)
      for (let k of [-1, 1]) {
        const x = p + 0.58 * k,
          y = h + 0.16 + flap * 0.53
        v(p, h, d + 0.36)
        v(x, y, d + 0.12)
        v(p, h, d - 0.23)
        v(p, h, d - 0.23)
        v(x, y, d + 0.12)
        v(x, y, d - 0.13)
        v(x, y, d + 0.12)
        v(p + 1.12 * k, h + flap, d - 0.33)
        v(x, y, d - 0.13)
      }
    }
    position.needsUpdate = true
  }
  return {
    update,
    dispose() {
      mesh.removeFromParent()
      geometry.dispose()
      material.dispose()
    },
  }
}
function remove(slot) {
  slot.G.removeFromParent()
  slot.G.traverse((o) => o.geometry?.dispose())
}
export function createWorld(scene, s) {
  const surfaces = createSurfaces(),
    birds = flock(scene),
    highland = aerialMap(scene, surfaces.noise),
    slots = new Map(),
    borders = new Map()
  let last = '',
    task = null
  function clear() {
    task = null
    slots.forEach(remove)
    slots.clear()
    borders.clear()
  }
  function update(s, dt) {
    const marker = [
      s.seed,
      s.routeKey ?? s.route?.join(',') ?? s.region,
      s.quality,
      s.season,
      s.kind === 'plane',
      Math.round(s.forest * 20),
      Math.round(s.buildings * 20),
      s.elevation,
    ].join(':')
    if (marker !== last) {
      clear()
      last = marker
    }
    surfaces.update(s, scene)
    birds.update(s)
    const air = s.altitude > 900,
      range = air ? 10 : s.quality === 0 ? 9 : s.quality === 1 ? 13 : 16
    const d = s.distance,
      index = floor(d / SEG),
      dx0 = center(d),
      slope = tangent(d)
    const cs = 1 / sqrt(1 + slope * slope),
      sn = cs * slope
    highland.update(s, cs, sn)
    if (s.altitude > 2010) {
      if (slots.size) clear()
      s.chunks = 1
      return
    }
    const startup = !slots.size || !slots.has(index) || (!air && slots.get(index).tier === 2)
    // Keep the previous LOD alive until the new strip is complete. Generation
    // yields between terrain, each bank and individual material batches. This
    // avoids rebuilding every visible LOD at once on a segment boundary.
    if (task) {
      const end = performance.now() + 2.35
      let result
      do {
        result = task.job.next()
      } while (!result.done && performance.now() < end)
      if (result.done) {
        if (slots.has(task.i)) remove(slots.get(task.i))
        scene.add(result.value.G)
        slots.set(task.i, result.value)
        task = null
      }
    }
    for (let [i, slot] of slots)
      if (abs(i - index) > range) {
        remove(slot)
        slots.delete(i)
      }
    for (let i of borders.keys()) if (abs(i - index) > range + 1) borders.delete(i)
    for (let n = 0; n <= range * 2; n++) {
      const offset = n % 2 ? -(n + 1) / 2 : n / 2,
        i = index + offset,
        delta = abs(offset)
      const tier = air ? 2 : delta <= 1 ? 0 : delta <= (s.quality === 0 ? 2 : 3) ? 1 : 2
      let slot = slots.get(i)
      if (!slot || slot.tier !== tier) {
        if (startup || (!slot && delta < 2)) {
          if (slot) remove(slot)
          slot = finish(section(i, tier, s, surfaces.materials, borders))
          scene.add(slot.G)
          slots.set(i, slot)
        } else if (!task) {
          const spec = { ...s, route: s.route?.slice() }
          task = { i, job: section(i, tier, spec, surfaces.materials, borders) }
        }
      }
      if (!slot) continue
      const z = d - i * SEG
      slot.G.matrix.set(cs, 0, sn, -dx0 * cs + sn * z, 0, 1, 0, 0, -sn, 0, cs, dx0 * sn + cs * z, 0, 0, 0, 1)
      slot.G.matrixWorldNeedsUpdate = true
    }
    s.chunks = slots.size
  }
  update(s, 0)
  return {
    update,
    dispose() {
      clear()
      surfaces.dispose()
      highland.dispose()
      birds.dispose()
    },
  }
}
