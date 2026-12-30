import { maps as finish, models } from './detail.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { finishMaps } from './cabin-finish.js'

const pi = Math.PI,
  tau = pi * 2,
  both = [-1, 1],
  V = T.Vector3
const rowSpacing = {
  train: [2.29, 1.76, 2.55, 2.5, 1.87, 1.67, 3.22],
  plane: [0.93, 1.01, 1.65, 1.02, 1.17, 1.9],
  bus: [1.73, 1.89, 1.75, 2.1, 1.62, 2.34],
  car: [1.29, 1.32, 1.33, 1.27, 1.26, 1.22, 1.36, 1.55],
}
const liveries = {
  train: [0x12464a, 0xdae5e0, 0x334059, 0x637b91, 0x6d231b, 0xcad5d8, 0x182e35],
  plane: [0xbfcbd2, 0xe0e3ea, 0xf6ece0, 0x90adc5, 0xe6be69, 0x587684],
  bus: [0x1d4057, 0xba3e2d, 0xb18654, 0x26354c, 0x568886, 0xf0e1bf],
  car: [0x273842, 0x828579, 0xaa3525, 0xc6d7e1, 0xffbe00, 0xc52c16, 0x171d25, 0x47968d],
}

// A flat-sided contour with rounded corners. Each additional contour
// describes another step of the jamb, from the rubber seal to the veneer.
function contour(w, h, r, y, n = 9) {
  const a = []
  for (let i = 0; i < 4; i++)
    for (let j = 0; j <= n; j++) {
      let t = ((i + j / n) * pi) / 2
      a.push([
        y + (i === 0 || i === 3 ? 1 : -1) * (h / 2 - r) + Math.cos(t) * r,
        (i < 2 ? 1 : -1) * (w / 2 - r) + Math.sin(t) * r,
      ])
    }
  return a
}

export function createCabin(scene, state) {
  const { kind: k, model: m } = state,
    train = k === 'train',
    air = k === 'plane',
    bus = k === 'bus',
    car = k === 'car'
  const sleeper = (train && m === 2) || (bus && m === 3),
    lounge = (train && m === 6) || (air && m === 2) || (bus && m === 5) || (car && m >= 6)
  const old = (train && m === 4) || (bus && m === 4) || (car && (m === 2 || m === 7)),
    express = train && m === 0,
    glass = (train && m === 3) || (air && m === 5) || (bus && m === 2) || (car && [0, 1, 3, 5].includes(m))
  const doubleDeck = (train && m === 3) || (bus && m === 2),
    urban = (train && m === 5) || (bus && m === 1)
  const camper = (car && m === 7) || (bus && m === 5),
    jet = air && m <= 1,
    prop = air && [3, 4].includes(m)
  const pitch = rowSpacing[k][m],
    bays = car ? (m === 6 ? 5 : m === 7 ? 3 : 2) : air ? [17, 19, 7, 11, 3, 7][m] : bus ? 7 : 9
  const width = train
    ? 3.13
    : air
      ? [3.64, 5.62, 2.35, 2.76, 1.84, 3.29][m]
      : car
        ? m === 7
          ? 2.07
          : 1.88
        : 2.58
  const w = width / 2,
    h = car
      ? [1.32, 1.51, 1.41, 1.35, 1.39, 1.19, 1.43, 1.97][m]
      : air
        ? [2.25, 2.44, 1.94, 2.05, 1.55, 2.3][m]
        : doubleDeck
          ? 1.97
          : bus
            ? 2.18
            : 2.34
  const deck = doubleDeck ? 2.15 : 0,
    height = h + deck,
    length = pitch * bays,
    H = length / 2
  const winH = car
    ? h * (camper ? 0.49 : 0.45)
    : air
      ? [0.49, 0.52, 0.63, 0.5, 0.72, 1.52][m]
      : train
        ? [1.04, 1.01, 1.12, 1.29, 0.9, 1.13, 1.69][m]
        : [0.98, 1.12, 1.09, 1, 0.9, 1.24][m]
  const winW = car
    ? pitch - 0.16
    : air
      ? [0.445, 0.481, 0.89, 0.51, 0.93, 1.72][m]
      : pitch - (old ? 0.4 : urban ? 0.28 : 0.33)
  const cy = car ? h * 0.68 : air ? Math.min(1.26, h * 0.61) : doubleDeck ? 1.16 : 1.31
  const r = Math.min(winW * 0.47, winH * 0.44, car ? 0.092 : air ? 0.3 : old ? 0.087 : 0.164)
  const dist = car
    ? 0.53
    : air
      ? [0.502, 0.53, 0.61, 0.51, 0.54, 0.84][m]
      : bus
        ? 0.91
        : train && m === 4
          ? 0.88
          : 1.055
  const margin = car ? 0.022 : air ? 0.066 : 0.067
  const rightSeat = car && bays === 2 ? pitch * 0.5 : 0
  const front = -H + pitch * 0.5,
    rear = H - pitch * 0.5
  const root = new T.Group()
  scene.add(root)
  const maps = finishMaps(),
    geo = new Map(),
    mats = [],
    lights = [],
    dynamic = [],
    shades = [],
    curtains = [],
    actors = [],
    swivel = [],
    updates = []
  const eye = new V(),
    matMap = {}
  function group(x = 0, y = 0, z = 0, p = root, dyn = false) {
    const obj = new T.Group()
    obj.position.set(x, y, z)
    p.add(obj)
    if (dyn) dynamic.push(obj)
    return obj
  }
  // The cabin uses tightly batched Phong materials and physically modelled
  // bevels. Low ambient emissive colour substitutes for bounced cabin light.
  function mat(c, texture = null, shine = 21, glow = 0.12, opts = {}) {
    const id = [c, texture?.id, shine, glow].join(',')
    if (!Object.keys(opts).length && matMap[id]) return matMap[id]
    const a = new T.MeshPhongMaterial({
      color: c,
      map: texture,
      shininess: shine,
      specular: shine > 50 ? 0x8e8270 : shine > 20 ? 0x392f28 : 0x181716,
      emissive: c,
      emissiveMap: texture,
      emissiveIntensity: glow,
      ...opts,
    })
    if (glow > 0) lights.push([a, glow])
    if (!Object.keys(opts).length) matMap[id] = a
    mats.push(a)
    return a
  }
  function lit(color, map = null, opts = {}) {
    let a = new T.MeshBasicMaterial({ color, map, ...opts })
    mats.push(a)
    return a
  }
  const oak = mat(old ? 0xfac098 : express ? 0xffc99e : camper ? 0xffe9cc : 0xd2ab90, finish.wood, 48, 0.26)
  const linen = mat(old ? 0x855636 : air ? 0x939cb4 : 0x957454, maps.wool, 6, 0.29, { side: T.DoubleSide })
  const paper = mat(0xe9dbc3, maps.wool, 10, 0.18),
    cream = mat(0xe2d8c7, null, 32, 0.25)
  const grain = mat(old ? 0xcf977c : express ? 0xb08372 : 0x895f55, finish.wood, 32, 0.16)
  const skin = mat(liveries[k][m], null, 65, 0.016),
    stripe = mat(old || express ? 0xd69f50 : air ? 0x144366 : 0xb3c4ca, null, 44, 0.08)
  const trim = mat(old || express || lounge || sleeper ? 0xd3984f : 0xaeb6b9, null, 92, 0.29)
  const black = mat(0x111417, null, 18, 0.09),
    rubber = mat(0x201e1a, null, 8, 0.16)
  const steel = mat(0x788188, null, 91, 0.11),
    bright = mat(0xd4dce1, null, 93, 0.15)
  const upholstery = mat(
    old
      ? 0x792e28
      : air
        ? 0x253552
        : car
          ? m === 5
            ? 0x73261f
            : 0x303039
          : bus
            ? m === 1
              ? 0x316585
              : 0x334255
            : express
              ? 0x204340
              : lounge
                ? 0x784731
                : 0x374453,
    maps.wool,
    17,
    0.27,
  )
  for (const m of [oak, grain, linen, upholstery]) {
    m.normalMap =
      m === oak || m === grain ? finish.grain : m === upholstery && car ? finish.hide : finish.fabric
    m.normalScale.setScalar(m === oak || m === grain ? 1.6 : 0.37)
  }
  const inner = old || sleeper || lounge || express ? grain : car ? black : cream
  const lining = old || sleeper || lounge || express ? oak : car ? upholstery : mat(0xb9c0be, null, 32, 0.21)
  for (const m of new Set([cream, black, lining])) {
    if (m.normalMap) continue
    m.normalMap = finish.hide
    m.normalScale.setScalar(m === black ? 0.24 : 0.085)
  }
  const carpet = mat(air ? 0x34364a : 0x342c2a, maps.wool, 8, 0.19)
  const LED = lit(0xffd492),
    white = lit(0xfff7dd),
    red = lit(0xfa4121),
    screen = lit(0xffffff, maps.display),
    dial = lit(0xf6edcc, maps.dial)
  const shadeMat = lit(0x130c09, maps.shadow, { transparent: true, opacity: 0.72, depthWrite: false })
  const screw = mat(0x4b4542, null, 82, 0.1),
    aqua = lit(0x68cbcf)
  function mesh(geometry, material, x = 0, y = 0, z = 0, p = root) {
    const obj = new T.Mesh(geometry, material)
    obj.position.set(x, y, z)
    p.add(obj)
    return obj
  }
  function shape(key, build) {
    if (!geo.has(key)) geo.set(key, build())
    return geo.get(key)
  }
  function box(p, a, x, y, z, X, Y, Z, R = 0) {
    const b = shape([X, Y, Z, R].join('/'), () =>
      R ? new RoundedBoxGeometry(X, Y, Z, R > 0.08 ? 2 : 1, R) : new T.BoxGeometry(X, Y, Z),
    )
    return mesh(b, a, x, y, z, p)
  }
  function tube(p, a, x, y, z, R, L, axis = 'y', n = 16, R2 = R) {
    let o = mesh(
      shape(['t', R, L, n, R2].join('/'), () => new T.CylinderGeometry(R, R2, L, n)),
      a,
      x,
      y,
      z,
      p,
    )
    if (axis === 'x') o.rotation.z = -pi / 2
    if (axis === 'z') o.rotation.x = pi / 2
    return o
  }
  function ball(p, a, x, y, z, X, Y, Z) {
    const o = mesh(
      shape('oval', () => new T.SphereGeometry(1, 14, 10)),
      a,
      x,
      y,
      z,
      p,
    )
    o.scale.set(X, Y, Z)
    return o
  }
  function ring(p, a, x, y, z, R, r, axis = 'z') {
    let o = mesh(
      shape('r' + R + '/' + r, () => new T.TorusGeometry(R, r, 8, 36)),
      a,
      x,
      y,
      z,
      p,
    )
    if (axis === 'x') o.rotation.y = pi / 2
    if (axis === 'y') o.rotation.x = pi / 2
    return o
  }
  function flat(p, a, x, y, z, X, Y, floor = false) {
    let o = mesh(
      shape('plane' + X + '/' + Y, () => new T.PlaneGeometry(X, Y)),
      a,
      x,
      y,
      z,
      p,
    )
    if (floor) o.rotation.x = -pi / 2
    return o
  }
  function bar(p, a, start, end, r = 0.01) {
    let v = new V(...end).sub(new V(...start))
    let obj = tube(p, a, ...start, r, v.length(), 'y', 8)
    obj.position.addScaledVector(v, 0.5)
    obj.quaternion.setFromUnitVectors(new V(0, 1, 0), v.normalize())
    return obj
  }
  function patch(p, a, positions, indices, uv) {
    const b = new T.BufferGeometry()
    b.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    b.setAttribute('uv', new T.Float32BufferAttribute(uv || new Array((positions.length / 3) * 2).fill(0), 2))
    b.setIndex(indices)
    b.computeVertexNormals()
    return mesh(b, a, 0, 0, 0, p)
  }
  function frame(p, y, z, wide, tall, W, L, Y, Z, R, thin = false) {
    let prev
    function step(x, d, a, ext = false) {
      const segments = air && Math.abs(z) < 0.011 ? 14 : 6
      const shape = ext
        ? contour(L, Y, 0.00001, Y / 2, segments)
        : contour(wide + 2 * d, tall + 2 * d, R + d, y, segments)
      const points = shape.map(([i, j]) => [x, i, j + (ext ? Z : z)])
      if (prev) {
        const pos = [],
          idx = [],
          uv = []
        for (let i = 0; i < points.length; i++) {
          const n = i * 2,
            N = (i * 2 + 2) % (points.length * 2)
          pos.push(...prev[i], ...points[i])
          uv.push(prev[i][2] * 0.74, prev[i][1] * 0.8, points[i][2] * 0.74, points[i][1] * 0.8)
          idx.push(n, n + 1, N, N, n + 1, N + 1)
        }
        a.side = T.DoubleSide
        patch(p, a, pos, idx, uv)
      }
      prev = points
    }
    const t = Math.min(
      0.99,
      (L - wide) / 0.29,
      (Y / 2 - Math.abs(y - Y / 2) - tall / 2) / 0.145,
      thin ? 0.57 : 1,
    )
    step(W + 0.021, 0.016 * t, null)
    step(W + 0.01, 0, black)
    step(W - 0.004, 0, rubber)
    step(W - 0.011, 0.011 * t, black)
    step(W - 0.012, 0.018 * t, steel)
    step(W - 0.014, 0.022 * t, black)
    step(W - margin + 0.008, 0.047 * t, air ? cream : lining)
    step(W - margin, 0.056 * t, air ? cream : trim)
    step(W - margin - 0.001, 0.065 * t, air ? cream : trim)
    step(W - margin + 0.005, 0.072 * t, air ? cream : rubber)
    step(W - margin + 0.005, 0, inner, true)
    prev = null
    step(W + 0.021, 0.016 * t, null)
    step(W + 0.023, 0.033 * t, rubber)
    step(W + 0.023, 0, skin, true)
  }
  // Each curtain uses a gathered surface at the tie, rather than a flat
  // fabric card. The pleats broaden as the curtain moves across the pane.
  function curtain(p, dir) {
    const length = winH + 0.151,
      I = 36,
      J = 12,
      verts = [],
      idx = [],
      uv = []
    const center = group(-margin - 0.059, cy + 0.01, dir * (winW * 0.5 + 0.082), p, true)
    for (let j = 0; j <= J; j++)
      for (let i = 0; i <= I; i++) {
        const u = i / I,
          v = j / J,
          fold = Math.cos(u * 10 * pi + 0.45 * Math.sin(v * 5))
        const gather = 0.58 + 0.43 * Math.min(1, Math.pow(Math.abs(v - 0.36) * 2.45, 0.8))
        verts.push(
          0.021 * fold * gather - 0.018 * (1 - gather),
          length * (v - 0.5) + 0.012 * (1 - v) * fold,
          -dir * u * gather,
        )
        uv.push(u, v * 3)
        if (i < I && j < J) {
          const n = i + j * (I + 1)
          idx.push(n, n + 1, n + I + 1, n + 1, n + I + 2, n + I + 1)
        }
      }
    const cloth = patch(center, linen, verts, idx, uv)
    const tie = group(0, -length * 0.14, -dir * 0.3, center)
    box(tie, trim, -0.024, 0, 0, 0.038, 0.042, 0.655, 0.015)
    box(tie, grain, -0.045, 0, 0, 0.004, 0.017, 0.61, 0.002)
    curtains.push([center, tie, cloth, dir])
  }
  const sides = []
  for (let level = 0; level <= (doubleDeck ? 1 : 0); level++) {
    const room = group(0, level * deck)
    box(room, carpet, 0, -0.057, 0, width, 0.114, length)
    for (const side of both) {
      const wall = group(side * w, 0, 0, room)
      if (side < 0) wall.rotation.y = pi
      sides.push(wall)
      const inset = express ? -0.065 : 0
      for (let i = 0; i < bays; i++) {
        let z = front + i * pitch
        const panel = group(0, 0, z, wall)
        frame(panel, cy, side * inset, winW, winH, 0, pitch, h, 0, r, car)
        if (old || express || lounge || sleeper) {
          box(panel, trim, -margin - 0.002, cy - winH / 2 - 0.138, 0, 0.008, 0.01, pitch)
          box(panel, grain, -margin - 0.001, 0.195, 0, 0.016, 0.32, pitch)
          box(panel, trim, -margin - 0.011, 0.35, 0, 0.013, 0.011, pitch)
        }
        if (!car && !air) {
          box(panel, lining, -0.105, cy - winH / 2 - 0.09, 0, 0.138, 0.044, pitch, 0.01)
          box(panel, trim, -0.176, cy - winH / 2 - 0.092, 0, 0.008, 0.013, pitch)
        }
        box(panel, black, -margin - 0.001, h / 2, pitch * 0.5 - 0.002, 0.012, h, 0.005)
        if (old || express || sleeper || lounge || (bus && m === 0)) {
          tube(panel, trim, -0.125, cy + winH / 2 + 0.099, 0, 0.013, pitch, 'z', 10)
          if (Math.abs(z) < 0.01 && level === (doubleDeck ? 1 : 0)) {
            for (const d of both) curtain(panel, d)
          } else
            for (const d of both)
              for (let j = 0; j < 4; j++) {
                box(
                  panel,
                  linen,
                  -0.092,
                  cy,
                  d * (winW * 0.5 + 0.067 - j * 0.046),
                  0.057,
                  winH + 0.15,
                  0.059,
                  0.022,
                )
              }
        }
        if (jet || (air && m === 3)) {
          box(panel, cream, -0.05, cy + winH * 0.5 + 0.072, 0, 0.054, 0.055, 0.2, 0.023)
          box(panel, steel, -0.081, cy + winH * 0.5 + 0.068, 0, 0.012, 0.019, 0.076, 0.006)
        }
      }
      const shade = group(-margin - 0.014, cy + winH * 0.5 + 0.054, 0, wall, true)
      box(shade, air ? cream : paper, 0, -0.5, 0, 0.023, 1, winW + 0.09, 0.01)
      box(shade, trim, -0.015, -1, 0, 0.023, 0.018, winW + 0.11, 0.006)
      box(shade, black, -0.031, -0.982, 0, 0.012, 0.026, 0.108, 0.005)
      shades.push([shade, side, level])
      box(wall, stripe, 0.026, cy - winH / 2 - 0.087, 0, 0.012, 0.062, length)
      box(wall, black, 0.026, 0.053, 0, 0.02, 0.096, length)
      box(wall, inner, -0.127, h - 0.06, 0, 0.25, 0.12, length, 0.036)
      if (!car) {
        box(wall, LED, -0.236, h - 0.125, 0, 0.028, 0.009, length)
        if (!glass && h > 1.92 && !lounge && !sleeper) {
          box(wall, lining, -0.425, h - 0.183, 0, 0.6, 0.296, length, 0.065)
          box(wall, trim, -0.715, h - 0.276, 0, 0.031, 0.042, length, 0.012)
          box(wall, black, -0.44, h - 0.337, 0, 0.156, 0.024, length, 0.01)
          for (let i = 0; i < bays; i++) {
            const z = front + i * pitch
            box(wall, rubber, -0.727, h - 0.17, z - pitch * 0.5, 0.006, 0.21, 0.008)
            box(wall, trim, -0.732, h - 0.19, z, 0.021, 0.025, 0.126, 0.009)
            for (let a = -1; a <= 1; a++) {
              tube(wall, steel, -0.44, h - 0.353, z + a * 0.125, 0.045, 0.013)
              tube(wall, a === 0 ? black : LED, -0.44, h - 0.367, z + a * 0.125, 0.032, 0.016)
            }
          }
        }
      }
    }
    if (!glass || (level === 0 && doubleDeck))
      box(room, lining, 0, h + 0.033, 0, width + 0.05, 0.066, length, 0.029)
    else {
      for (let i = 0; i <= bays; i++) box(room, inner, 0, h, -H + i * pitch, width, 0.065, 0.084, 0.028)
      for (const a of both) box(room, trim, a * (w - 0.255), h, 0, 0.052, 0.075, length, 0.021)
    }
    for (let a of both) {
      const cap = group(0, 0, H * a, room)
      cap.rotation.y = (-a * pi) / 2
      frame(cap, cy, 0, width - (car ? 0.245 : 0.37), winH, 0, width, h, 0, r, true)
      if (train) {
        box(cap, lining, -0.04, h * 0.466, 0, 0.085, h * 0.93, 0.73, 0.036)
        box(cap, black, -0.089, 1.27, 0, 0.012, 0.71, 0.455, 0.004)
        box(cap, trim, -0.104, 0.866, 0.258, 0.028, 0.14, 0.023, 0.012)
        flat(cap, screen, -0.091, 1.31, 0, 0.423, 0.223).rotation.y = -pi / 2
      }
    }
  }
  // Seats and travellers --------------------------------------------------
  const sx = w - dist,
    seatY = car ? cy - 0.65 : 0.48
  const packShapes = []
  let passengerSeed = 821
  function rnd() {
    return (passengerSeed = (Math.imul(passengerSeed, 1664525) + 1013904223) >>> 0) / 4294967296
  }
  const face = [0x7d4c35, 0xe5b397, 0xc38056, 0x9a603e, 0xedc3a0].map((c) => mat(c))
  const clothing = [0x333d4c, 0x72554a, 0x353e3a, 0x946448, 0x738492, 0x715056].map((c) => mat(c))
  const hair = [0x291e19, 0x17161a, 0x6d4430, 0x997248, 0x9a9694].map((c) => mat(c))
  function person(x, y, z, driver = false, standing = false) {
    let p = group(x, y, z, root, true),
      coat = clothing[Math.floor(rnd() * 6)],
      skin = face[Math.floor(rnd() * 5)],
      locks = hair[Math.floor(rnd() * 5)]
    p.scale.set(0.96 + rnd() * 0.06, 0.89 + rnd() * 0.14, 1)
    let pose = driver ? 0 : Math.floor(rnd() * 4)
    const head = group(0, 0.635, -0.016, p, true)
    ball(p, coat, 0, 0.291, 0.031, 0.183, 0.295, 0.126)
    ball(p, coat, 0, 0.416, 0.016, 0.223, 0.091, 0.111)
    tube(p, skin, 0, 0.525, 0, 0.055, 0.142)
    ball(head, skin, 0, 0, 0, 0.087, 0.124, 0.108)
    ball(head, skin, 0, -0.052, -0.036, 0.072, 0.074, 0.069)
    ball(head, locks, 0, 0.058, 0.019, 0.095, 0.093, 0.113)
    ball(head, locks, 0, 0.015, 0.057, 0.091, 0.103, 0.07)
    if (rnd() > 0.51) ball(head, locks, 0, -0.065, 0.077, 0.111, 0.168, 0.064)
    ball(head, skin, 0, -0.03, -0.106, 0.014, 0.02, 0.017)
    for (let a of both) {
      ball(head, skin, 0.084 * a, -0.02, 0.01, 0.012, 0.026, 0.017)
      ball(head, black, 0.035 * a, -0.004, -0.098, 0.008, 0.004, 0.004)
      bar(p, coat, [0.181 * a, 0.415, 0.015], [0.19 * a, 0.166, -0.094], 0.054)
      const hand = [0.132 * a, driver ? 0.285 : pose === 1 ? 0.338 : 0.15, driver ? -0.38 : -0.266]
      bar(p, coat, [0.19 * a, 0.166, -0.094], hand, 0.042)
      ball(p, skin, ...hand, 0.043, 0.041, 0.06)
      const knee = [0.108 * a, standing ? -0.343 : 0.029, standing ? -0.054 : -0.367]
      bar(p, black, [0.096 * a, 0.045, 0], knee, 0.079)
      bar(p, black, knee, [0.106 * a, standing ? -0.79 : -seatY + 0.04, -0.46 + (standing ? 0.43 : 0)], 0.056)
      ball(
        p,
        rubber,
        0.106 * a,
        standing ? -0.803 : -seatY + 0.055,
        standing ? -0.055 : -0.497,
        0.075,
        0.06,
        0.151,
      )
    }
    if (pose === 1) box(p, paper, 0, 0.335, -0.285, 0.312, 0.195, 0.018).rotation.x = -0.28
    if (pose === 2) {
      box(p, black, 0.113, 0.202, -0.28, 0.078, 0.137, 0.012, 0.005)
      box(p, aqua, 0.113, 0.202, -0.27, 0.07, 0.126, 0.003)
    }
    actors.push({ p, head, pose, seed: rnd(), driver, standing, x, z })
    packShapes.push(p, head)
  }
  // Re-use one cabin chair mesh across the jet's seat rows. Each frame
  // compacts the instance list to the seats in front of the passenger.
  let seatModel
  const seatPositions = [],
    chairMeshes = []
  function seat(x, y, z, wide, near = false, driver = false) {
    const repeat = (jet || (air && m === 3)) && !near && !driver
    if (driver || (!near && actors.length < 16 && rnd() < 0.42)) person(x, y + seatY, z, driver)
    if (repeat) {
      seatPositions.push(new V(x, y, z))
      if (seatModel) return
    }
    const base = repeat ? group(0, 0, 0, root, true) : group(x, y, z)
    if (repeat) seatModel = base
    if (!car) flat(base, shadeMat, 0, 0.007, 0, wide * 1.67, 0.819, true)
    const Y = seatY
    box(base, black, 0, Y * 0.47, 0.014, wide * 0.78, Y * 0.93, 0.36, 0.042)
    box(base, upholstery, 0, Y - 0.052, -0.054, wide, 0.126, 0.506, 0.058)
    const back = group(0, Y, 0.21, base, near)
    if (near) swivel.push(back)
    const tall = car ? 0.549 : air ? 0.78 : 0.761
    back.rotation.x = 0.108
    box(back, upholstery, 0, tall * 0.48, 0, wide, tall, 0.145, 0.066)
    box(back, upholstery, 0, tall * 0.51, -0.073, wide * 0.77, tall * 0.79, 0.044, 0.022)
    box(
      back,
      old ? upholstery : car ? upholstery : paper,
      0,
      tall - 0.026,
      -0.044,
      wide * 0.74,
      0.176,
      0.161,
      0.067,
    )
    if (!car && !lounge) {
      box(back, black, 0, 0.347, 0.078, wide * 0.75, 0.226, 0.035, 0.015)
      box(back, lining, 0, 0.347, 0.102, wide * 0.686, 0.19, 0.017, 0.007)
      box(back, steel, 0, 0.441, 0.11, 0.073, 0.022, 0.021, 0.008)
      if (air || express || (bus && m === 0) || (train && m === 1)) {
        box(back, black, 0, 0.591, 0.079, wide * 0.685, 0.17, 0.038, 0.015)
        flat(back, screen, 0, 0.591, 0.101, wide * 0.594, 0.132)
      }
    }
    for (let a of both) {
      box(back, lining, a * wide * 0.46, tall * 0.392, -0.002, 0.028, tall * 0.746, 0.109, 0.013)
      box(base, rubber, a * wide * 0.526, Y + 0.181, -0.028, 0.048, 0.057, 0.403, 0.02)
      box(base, trim, a * wide * 0.526, Y + 0.146, -0.028, 0.035, 0.013, 0.372, 0.006)
      tube(base, black, a * wide * 0.526, Y + 0.043, 0.088, 0.019, 0.233)
    }
  }
  function sleeping(x, y, z, side) {
    const bed = group(x, y, z)
    box(bed, grain, 0, 0.25, 0, 0.834, 0.49, 2.035, 0.054)
    box(bed, paper, 0, 0.536, 0, 0.828, 0.155, 2.037, 0.072)
    box(bed, upholstery, 0, 0.639, -0.293, 0.839, 0.1, 1.452, 0.046)
    box(bed, paper, 0, 0.699, 0.334, 0.819, 0.038, 0.153, 0.015)
    box(bed, cream, 0, 0.682, 0.773, 0.646, 0.216, 0.4, 0.095)
    for (let i = -1; i < 2; i++) {
      box(bed, oak, -0.423 * side, 0.226, i * 0.644, 0.023, 0.354, 0.61, 0.011)
      box(bed, trim, -0.439 * side, 0.279, i * 0.644, 0.026, 0.03, 0.127, 0.012)
    }
  }
  for (let level = 0; level <= (doubleDeck ? 1 : 0); level++) {
    const y = level * deck
    for (let i = 0; i < bays; i++) {
      let z = front + i * pitch
      if (sleeper || (camper && !car && i === bays - 1)) {
        for (const d of both) if (!camper || d === 1) sleeping(d * (w - 0.535), y, z, d)
        if (i < bays - 1)
          for (const d of both)
            box(root, oak, d * (w - 0.581), y + h * 0.5, z + pitch / 2, 1.154, h, 0.038, 0.015)
        continue
      }
      if (camper && car && i === bays - 1) {
        sleeping(0.48, y, z - 0.278, 1)
        continue
      }
      for (let a of both) {
        const driver = i === 0 && a < 0 && (car || (bus && !level) || (air && m === 4))
        if (doubleDeck && i === bays - 1 && a === -1) continue
        const near = level === (doubleDeck ? 1 : 0) && Math.abs(rightSeat - z) < 0.001
        if (lounge && !car && i % 2 === 0 && !near && !driver) {
          const couch = group(a * (w - 0.506), y, z)
          couch.rotation.y = (a * pi) / 2
          box(couch, upholstery, 0, 0.273, 0, 1.56, 0.46, 0.581, 0.08)
          box(couch, upholstery, 0, 0.67, 0.23, 1.56, 0.55, 0.21, 0.085)
          box(couch, paper, 0.42, 0.65, 0.05, 0.347, 0.335, 0.121, 0.052).rotation.z = 0.22
        } else {
          let bx = driver && bus ? -w + 0.576 : a * sx
          let count = jet ? 3 : air && m === 3 ? 2 : 1
          let wide = jet ? 0.419 : air && m === 3 ? 0.406 : bus ? 0.506 : car ? 0.559 : lounge ? 0.69 : 0.591
          for (let q = 0; q < count; q++)
            seat(bx - a * q * (wide + 0.053), y, z, wide, near && q === 0, driver)
        }
        if (urban) {
          tube(root, steel, a * 0.487, y + h * 0.5, z + 0.4, 0.018, h)
          tube(root, LED, a * 0.487, y + 1.09, z + 0.4, 0.03, 0.085)
          if (a === -1 && i > 0 && i % 2 === 1) person(-0.11, y + 0.806, z, false, true)
        }
      }
      if (air && m === 1) for (let j = -1; j <= 1; j++) seat(0.473 * j, y, z, 0.422)
    }
    if (urban)
      for (let d of both) {
        tube(root, trim, d * 0.487, y + h - 0.2, 0, 0.02, length, 'z')
        for (let i = 0; i < bays; i++) {
          const z = front + i * pitch
          tube(root, rubber, d * 0.487, y + h - 0.311, z, 0.008, 0.204)
          ring(root, black, d * 0.487, y + h - 0.469, z, 0.063, 0.011, 'x')
        }
      }
  }
  if (doubleDeck) {
    for (let i = 0; i < 11; i++)
      box(root, steel, -w + 0.516, i * 0.19 + 0.076, rear - 0.87 + i * 0.157, 0.719, 0.114, 0.182, 0.026)
    bar(root, trim, [-w + 0.846, 0.92, rear - 0.87], [-w + 0.846, 2.88, rear + 0.7], 0.021)
  }
  if (camper || (train && m === 6)) {
    const x = -w + 0.365,
      z = car ? 0.413 : pitch * 1.46
    box(root, oak, x, 0.435, z, 0.611, 0.86, 1.193, 0.041)
    box(root, cream, x, 0.877, z, 0.654, 0.049, 1.22, 0.022)
    for (let a of both) {
      box(root, lining, x + 0.313, 0.483, z + a * 0.281, 0.026, 0.644, 0.534, 0.011)
      box(root, trim, x + 0.33, 0.704, z + a * 0.281, 0.021, 0.028, 0.157, 0.008)
    }
    if (camper) {
      box(root, steel, x, 0.893, z, 0.434, 0.032, 0.571, 0.014)
      box(root, rubber, x, 0.91, z, 0.319, 0.012, 0.469)
      ring(root, bright, x - 0.248, 1.022, z, 0.113, 0.013)
    } else {
      box(root, black, x + 0.343, 0.48, z, 0.025, 0.591, 0.981)
      for (let i = 0; i < 19; i++)
        ball(
          root,
          i % 3 ? red : LED,
          x + 0.359,
          0.308,
          z + i * 0.044 - 0.4,
          0.017,
          0.063 + Math.sin(i * 11) * 0.05,
          0.024,
        )
    }
  }
  // Passenger tray, lathed stoneware, coffee meniscus and walnut trim.
  const table = group(0, 0, 0, root, true)
  const coffee = group(0, 0, 0, table, true)
  const insetHeight = Math.max(0.52, cy - winH / 2 + 0.012)
  const tableWidth = Math.max(0.252, Math.min(0.812, dist - 0.096)),
    tableDepth = Math.min(0.943, pitch * 0.57)
  const surface = air ? lining : oak
  box(table, grain, -tableWidth * 0.5, -0.041, 0, tableWidth, 0.071, tableDepth, 0.028)
  box(table, trim, -tableWidth * 0.5, -0.019, 0, tableWidth + 0.004, 0.012, tableDepth + 0.004, 0.006)
  box(table, surface, -tableWidth * 0.5, -0.006, 0, tableWidth, 0.015, tableDepth, 0.007)
  for (const d of both) {
    tube(table, trim, -0.013, -0.058, d * tableDepth * 0.364, 0.021, 0.134, 'z')
    bar(
      table,
      steel,
      [-0.027, -0.41, d * tableDepth * 0.365],
      [-tableWidth * 0.624, -0.064, d * tableDepth * 0.365],
      0.017,
    )
  }
  const mug = group(-Math.min(0.204, tableWidth * 0.53), 0, -tableDepth * 0.213, table)
  flat(mug, shadeMat, 0, 0.003, 0, 0.324, 0.302, true)
  flat(mug, shadeMat, 0.027, 0.0034, 0.031, 0.303, 0.261, true)
  tube(mug, grain, 0, 0.006, 0, 0.103, 0.006, 'y', 44)
  tube(mug, trim, 0, 0.0093, 0, 0.094, 0.001, 'y', 44)
  tube(mug, cream, 0, 0.012, 0, 0.085, 0.006, 'y', 44)
  flat(mug, shadeMat, 0, 0.0154, 0, 0.152, 0.152, true)
  let profile = [
    [0, 0.016],
    [0.034, 0.016],
    [0.035, 0.019],
    [0.041, 0.022],
    [0.045, 0.029],
    [0.049, 0.051],
    [0.051, 0.103],
    [0.052, 0.122],
    [0.051, 0.126],
    [0.049, 0.127],
    [0.047, 0.126],
    [0.046, 0.122],
    [0.044, 0.043],
    [0, 0.032],
  ]
  mesh(
    new T.LatheGeometry(
      profile.map((t) => new T.Vector2(...t)),
      54,
    ),
    cream,
    0,
    0,
    0,
    mug,
  )
  for (const y of [0.115, 0.118]) ring(mug, trim, 0, y, 0, 0.0517, 0.00086, 'y')
  let handle = ring(mug, cream, 0, 0.077, 0.059, 0.032, 0.0075, 'x')
  handle.scale.z = 0.72
  const espresso = mat(0xedad86, maps.coffee, 43, 0.16, { specular: 0x261b12 })
  tube(coffee, espresso, 0, 0, 0, 0.046, 0.002, 'y', 48)
  coffee.position.set(mug.position.x, 0.115, mug.position.z)
  ring(mug, espresso, 0, 0.115, 0, 0.045, 0.0017, 'y')
  const logo = mat(0x0e3937, null, 33, 0.34)
  for (let i = 0; i < 3; i++) {
    let z = -0.011 + i * 0.009
    bar(mug, logo, [-0.049, 0.059, z - 0.008], [-0.05, 0.082 - i * 0.005, z], 0.0012)
    bar(mug, logo, [-0.05, 0.082 - i * 0.005, z], [-0.049, 0.059, z + 0.008], 0.0012)
  }
  if (!car && !air) {
    const journal = group(-0.278, 0.016, 0.208, table)
    journal.rotation.y = -0.188
    flat(journal, shadeMat, 0, -0.013, 0, 0.47, 0.382, true)
    flat(journal, shadeMat, 0.026, -0.012, 0.022, 0.415, 0.31, true)
    box(journal, upholstery, 0, 0, 0, 0.249, 0.023, 0.171, 0.01)
    box(journal, paper, 0, 0.019, 0, 0.243, 0.02, 0.165, 0.006)
    box(journal, upholstery, 0, 0.032, 0, 0.251, 0.009, 0.17, 0.004)
    box(journal, trim, 0, 0.037, 0.044, 0.244, 0.002, 0.01)
    tube(journal, trim, -0.008, 0.045, -0.032, 0.006, 0.143, 'x')
    tube(journal, black, 0.027, 0.045, -0.032, 0.0067, 0.061, 'x')
  }
  // Reading light, switch and USB / power plate by the current seat.
  const lamp = group(0, 0, 0, root, true),
    lampLens = lit(0xffedbb)
  if (!car) {
    box(lamp, lining, 0, 0, 0, 0.025, 0.241, 0.111, 0.012)
    box(lamp, black, -0.014, -0.058, 0, 0.018, 0.063, 0.068, 0.006)
    box(lamp, trim, -0.024, -0.058, 0, 0.005, 0.009, 0.032)
    tube(lamp, trim, -0.019, 0.052, 0, 0.04, 0.028, 'x', 32)
    tube(lamp, black, -0.041, 0.052, 0, 0.019, 0.021, 'x', 32)
    bar(lamp, trim, [-0.045, 0.052, 0], [-0.125, 0.037, 0.012], 0.012)
    const fixture = group(-0.12, 0.046, 0.012, lamp)
    fixture.rotation.z = -0.39
    tube(fixture, trim, 0, -0.01, 0, 0.031, 0.066, 'y', 32, 0.05)
    tube(fixture, black, 0, -0.049, 0, 0.049, 0.012, 'y', 32)
    tube(fixture, lampLens, 0, -0.054, 0, 0.041, 0.007, 'y', 32)
  }
  const bulb = new T.PointLight(0xffad5c, 0.9, 2.31, 1.48)
  root.add(bulb)
  // Dashboard, fascia, door fittings and meters.
  if (car || bus || (air && m === 4)) {
    const panelY = cy - winH * 0.5,
      driver = bus ? -w + 0.576 : -sx
    box(root, black, 0, panelY - 0.1, -H + 0.153, width - 0.116, 0.259, 0.296, 0.075)
    box(root, lining, 0, panelY - 0.188, -H + 0.218, width - 0.129, 0.116, 0.244, 0.052)
    box(root, trim, 0, panelY - 0.128, -H + 0.326, width - 0.148, 0.014, 0.022, 0.006)
    const wheel = group(driver, panelY + 0.009, -H + 0.399)
    wheel.rotation.x = -0.41
    tube(wheel, black, 0, 0, -0.076, 0.043, 0.139, 'z')
    ring(wheel, old ? oak : black, 0, 0, 0, bus ? 0.187 : 0.159, 0.016)
    tube(wheel, black, 0, 0, 0.002, 0.058, 0.067, 'z')
    tube(wheel, trim, 0, 0, 0.036, 0.023, 0.007, 'z')
    for (let i = 0; i < 3; i++) {
      let a = i === 0 ? pi : i === 1 ? -1.4 : 1.4
      bar(wheel, steel, [0, 0, 0], [Math.sin(a) * 0.157, Math.cos(a) * 0.157, 0], 0.019)
    }
    if (!(car && m === 3))
      for (let i = -1; i <= 1; i++) {
        const x = driver + 0.118 * i
        tube(root, steel, x, panelY + 0.031, -H + 0.275, 0.058, 0.075, 'z', 32)
        tube(root, dial, x, panelY + 0.031, -H + 0.314, 0.052, 0.003, 'z', 32)
      }
    const nav = group(0, panelY, -H + 0.339)
    nav.rotation.x = -0.108
    box(nav, black, 0, 0, 0, 0.322, 0.177, 0.03, 0.014)
    flat(nav, screen, 0, 0, 0.017, 0.299, 0.152)
    for (const d of both) {
      box(root, steel, d * (w - 0.133), panelY - 0.047, -H + 0.31, 0.116, 0.056, 0.025, 0.011)
      for (let j = -1; j <= 1; j++)
        box(root, black, d * (w - 0.133), panelY - 0.047 + 0.012 * j, -H + 0.327, 0.09, 0.007, 0.008)
      if (car)
        for (let i = 0; i < bays; i++) {
          const z = front + i * pitch
          box(root, lining, d * (w - 0.073), panelY - 0.169, z, 0.132, 0.157, 0.727, 0.05)
          box(root, trim, d * (w - 0.146), panelY - 0.105, z - 0.238, 0.034, 0.029, 0.155, 0.011)
          box(root, LED, d * (w - 0.131), panelY - 0.097, z, 0.012, 0.007, 0.623)
        }
    }
    if (car) {
      box(root, black, 0, 0.196, front + 0.056, 0.248, 0.315, 0.917, 0.063)
      tube(root, old ? trim : black, 0, 0.419, front - 0.073, 0.028, 0.162)
      ball(root, lining, 0, 0.513, front - 0.073, 0.047, 0.047, 0.052)
      if (m === 4 || m === 6) {
        box(root, black, 0, 0.353, front + pitch * 0.5, width, 0.734, 0.065, 0.029)
        box(root, black, 0, h - 0.11, front + pitch * 0.5, width, 0.22, 0.069, 0.022)
        box(root, black, 0, 0.747, front + pitch * 0.5, 0.321, 0.176, 0.066, 0.025)
        flat(root, screen, 0, 0.748, front + pitch * 0.5 + 0.035, 0.272, 0.135)
      }
    }
  }
  function roadWheel(p, x, y, z, side, R) {
    const whe = group(x, y, z, p)
    tube(whe, rubber, 0, 0, 0, R, 0.211, 'x', 30)
    tube(whe, steel, side * 0.103, 0, 0, R * 0.743, 0.023, 'x', 28)
    tube(whe, black, side * 0.118, 0, 0, R * 0.61, 0.014, 'x', 28)
    tube(whe, trim, side * 0.13, 0, 0, R * 0.22, 0.014, 'x')
    const hub = group(side * 0.126, 0, 0, whe, true)
    for (let i = 0; i < 5; i++)
      box(hub, bright, 0, 0, 0, 0.009, R * 0.068, R * 1.397).rotation.x = (i * pi) / 5
    updates.push((s) => (hub.rotation.x = -s.distance / R))
  }
  const interior = group(0, 0, 0, root, true)
  if (air || car)
    for (const item of [...root.children]) if (item !== interior && item !== bulb) interior.add(item)
  // Exterior car coachwork is formed by lofting closed sections across
  // the wheelbase. Glass shares the rail and pillar edges with the body.
  const outer = group(0, 0, 0, root, true)
  const tint = mat(0x233441, null, 82, 0.07, { side: T.DoubleSide })
  function panelQuad(p, a, v0, v1, v2, v3) {
    a.side = T.DoubleSide
    patch(p, a, [...v0, ...v1, ...v2, ...v3], [0, 1, 2, 0, 2, 3])
  }
  if (car) {
    const tall = m === 1 || m === 7,
      fast = m === 5 || m === 3,
      sedan = m === 0 || m === 4 || m === 6
    const rise = m === 7 ? 0.92 : tall ? 0.736 : fast ? 0.536 : 0.621,
      R = h * 0.85
    const f = -H - 1.039,
      b = H + 0.759
    const stations = [
      [f, 0.701, 0.292, 0.098],
      [f + 0.071, 0.842, 0.383, 0.178],
      [f + 0.188, 0.915, 0.429, 0.227],
      [-H - 0.328, 0.939, 0.518, 0.251],
      [-H - 0.064, 0.943, rise - 0.038, 0.26],
      [0, 0.948, rise, 0.262],
      [H - 0.173, 0.944, rise, 0.276],
      [H + 0.264, 0.939, rise - 0.011, 0.247],
      [b - 0.117, 0.917, rise - 0.071, 0.226],
      [b, 0.817, rise - 0.119, 0.137],
    ]
    if (tall)
      for (const a of stations)
        if (a[0] < -H - 0.11) {
          a[2] += camper ? 0.281 : 0.118
          a[3] += 0.084
        }
    if (m === 7) for (const a of stations) a[1] *= 1.09
    function slice([z, X, Y, A]) {
      return [
        [-X * 0.938, -0.121],
        [-X, 0.035],
        [-X, A],
        [-X * 0.97, Y - 0.077],
        [-X * 0.91, Y - 0.031],
        [-X * 0.7, Y],
        [-X * 0.52, Y - 0.007],
        [0, Y + 0.014],
        [X * 0.52, Y - 0.007],
        [X * 0.7, Y],
        [X * 0.91, Y - 0.031],
        [X * 0.97, Y - 0.077],
        [X, A],
        [X, 0.035],
        [X * 0.938, -0.121],
      ].map(([x, y]) => [x, y, z])
    }
    const sections = stations.map(slice)
    for (let j = 0; j < sections.length - 1; j++) {
      const u = sections[j],
        v = sections[j + 1]
      for (let i = 0; i < u.length; i++) {
        const next = (i + 1) % u.length
        panelQuad(outer, skin, u[i], u[next], v[next], v[i])
      }
    }
    for (const row of [sections[0], sections[sections.length - 1]]) {
      for (let i = 0; i < row.length - 1; i++)
        panelQuad(outer, skin, row[i], row[i + 1], [0, 0.143, row[0][2]], [0, 0.144, row[0][2]])
    }
    const topFront = -H + (m === 7 ? 0.126 : fast ? 0.676 : 0.49),
      topBack = H + (tall ? 0.244 : fast ? -0.438 : -0.261)
    const fs = -H - 0.151,
      bs = H + (tall ? 0.395 : 0.294)
    const bottomW = w * 0.931,
      roofW = w * (tall ? 0.88 : 0.804)
    for (let a of both) {
      const lowF = [a * bottomW, rise - 0.064, fs],
        lowB = [a * bottomW, rise - 0.072, bs]
      const topF = [a * roofW, R - 0.035, topFront],
        topB = [a * roofW, R - 0.024, topBack]
      panelQuad(outer, tint, lowF, lowB, topB, topF)
      bar(outer, skin, lowF, topF, 0.045)
      bar(outer, skin, lowB, topB, tall ? 0.048 : 0.083)
      bar(outer, trim, lowF, lowB, 0.018)
      bar(outer, skin, topF, topB, 0.04)
      for (let i = 1; i < bays; i++) {
        let z = -H + pitch * i
        bar(outer, black, [a * bottomW, rise - 0.046, z], [a * roofW, R - 0.015, z + 0.078], 0.046)
        bar(outer, rubber, [a * (w + 0.008), 0.029, z], [a * (w + 0.009), rise - 0.192, z], 0.005)
      }
      for (let i = 0; i < bays; i++) {
        box(outer, trim, a * (w + 0.011), rise - 0.222, front + i * pitch + 0.317, 0.026, 0.031, 0.165, 0.013)
      }
      box(outer, trim, a * (w + 0.008), 0.013, 0.16, 0.018, 0.041, length + 0.132, 0.007)
      box(outer, skin, a * (w + 0.057), rise - 0.014, fs + 0.346, 0.204, 0.108, 0.133, 0.049).rotation.y =
        -a * 0.27
      box(outer, bright, a * (w + 0.064), rise - 0.014, fs + 0.405, 0.171, 0.082, 0.035, 0.016).rotation.y =
        -a * 0.27
      const lampY = stations[1][2] - 0.139
      const cluster = group(a * 0.648, lampY, f + 0.002, outer)
      cluster.rotation.y = -a * 0.31
      box(cluster, black, 0, 0, 0, 0.337, 0.14, 0.095, 0.042)
      if (old) for (let j of both) tube(cluster, white, j * 0.077, 0, -0.052, 0.056, 0.029, 'z', 24)
      else {
        box(cluster, white, 0, 0.027, -0.054, 0.31, 0.024, 0.035, 0.011)
        box(cluster, white, -a * 0.135, 0, -0.054, 0.022, 0.084, 0.031, 0.011)
        tube(cluster, white, -a * 0.057, -0.014, -0.054, 0.027, 0.019, 'z')
      }
      box(outer, red, a * 0.58, rise - 0.21, b - 0.007, 0.422, 0.078, 0.058, 0.026)
      box(outer, rubber, a * 0.582, 0.026, f + 0.024, 0.311, 0.096, 0.072, 0.032)
      tube(outer, steel, a * 0.649, -0.06, b, 0.049, 0.1, 'z')
      tube(outer, black, a * 0.649, -0.06, b + 0.052, 0.039, 0.01, 'z')
      for (let d of both) {
        const arch = group(a * (w + 0.011), -0.033, d * (H + 0.19), outer)
        mesh(
          shape('wheel arch', () => new T.TorusGeometry(0.336, 0.022, 6, 28, pi)),
          black,
          0,
          0,
          0,
          arch,
        ).rotation.y = pi / 2
        flat(outer, shadeMat, a * (w - 0.126), -0.327, d * (H + 0.19), 0.738, 0.916, true)
      }
    }
    let frontRoof = [-roofW, R - 0.035, topFront],
      rearRoof = [-roofW, R - 0.024, topBack]
    panelQuad(
      outer,
      tint,
      [-bottomW, rise - 0.065, fs],
      [bottomW, rise - 0.065, fs],
      [roofW, R - 0.035, topFront],
      frontRoof,
    )
    panelQuad(
      outer,
      tint,
      [-bottomW, rise - 0.072, bs],
      [bottomW, rise - 0.072, bs],
      [roofW, R - 0.024, topBack],
      rearRoof,
    )
    flat(outer, shadeMat, 0, -0.326, 0, width * 1.879, length + 3.443, true)
    box(
      outer,
      skin,
      0,
      R - 0.004,
      (topFront + topBack) / 2,
      roofW * 2 + 0.019,
      0.094,
      topBack - topFront + 0.043,
      0.046,
    )
    if (glass) box(outer, tint, 0, R + 0.031, 0.098, roofW * 1.71, 0.033, (topBack - topFront) * 0.6, 0.016)
    if (m === 4) box(outer, LED, 0, R + 0.122, 0, 0.55, 0.148, 0.187, 0.041)
    if (m === 5) {
      box(outer, black, 0, 0.674, H + 0.632, 1.67, 0.06, 0.28, 0.028)
      for (let a of both) box(outer, black, a * 0.557, 0.525, H + 0.621, 0.036, 0.301, 0.097)
    }
    box(outer, black, 0, stations[0][2] * 0.443, f - 0.031, 0.918, 0.234, 0.062, 0.029)
    for (let i = -9; i <= 9; i++)
      box(outer, old ? trim : steel, i * 0.046, stations[0][2] * 0.44, f - 0.064, 0.011, 0.206, 0.014)
    box(outer, cream, 0, 0.09, b + 0.021, 0.32, 0.147, 0.032, 0.009)
    if (m === 2)
      for (let d of both)
        box(outer, bright, 0, -0.016, d < 0 ? f - 0.034 : b + 0.037, 1.653, 0.098, 0.074, 0.035)
  }
  if (!air && !car) {
    if (!glass) {
      box(root, skin, 0, height + 0.075, 0, width + 0.023, 0.124, length + 0.043, 0.061)
      for (let i = -1; i <= 1; i++) {
        box(root, steel, 0, height + 0.174, i * length * 0.295, width * 0.478, 0.193, 1.783, 0.069)
        for (let d = -6; d <= 6; d++)
          box(root, black, 0, height + 0.273, i * length * 0.295 + d * 0.109, width * 0.393, 0.01, 0.035)
      }
    } else {
      box(outer, tint, 0, height - 0.006, 0, width - 0.079, 0.029, length - 0.02, 0.011)
    }
    const windowTint = mat(0x507486, null, 86, 0.032, {
      transparent: true,
      opacity: 0.31,
      depthWrite: false,
      side: T.DoubleSide,
    })
    for (let level = 0; level <= (doubleDeck ? 1 : 0); level++)
      for (let d of both) {
        box(outer, windowTint, d * (w + 0.009), cy + level * deck, 0, 0.002, winH + 0.014, length - 0.066)
        box(outer, windowTint, 0, cy + level * deck, d * (H + 0.009), width - 0.072, winH + 0.014, 0.002)
      }
    if (bus) {
      box(root, black, 0, 0.265, -H - 0.042, width * 0.814, 0.321, 0.053, 0.024)
      for (let j = -2; j <= 2; j++)
        box(root, steel, 0, 0.26 + j * 0.051, -H - 0.073, width * 0.637, 0.011, 0.018)
      for (let d of both) box(root, skin, d * (w + 0.17), cy, -H + 0.153, 0.249, 0.331, 0.152, 0.062)
    }
  }
  if (!air) {
    const floor = car ? 0.36 : bus ? 0.82 : 1.16
    const rad = car ? 0.327 : bus ? 0.446 : 0.39
    const wheelbase = car ? H + 0.19 : bus ? H - 2.284 : H - 1.44
    box(car ? outer : root, black, 0, -0.148, 0, width - 0.239, 0.153, length)
    if (car) {
      box(interior, skin, 0, 0.161, -H - 0.436, width, 0.648, 1.171, 0.153)
      box(interior, skin, 0, 0.115, H + 0.292, width, 0.581, 0.927, 0.159)
      for (let a of both) {
        ball(interior, skin, a * (w + 0.076), cy - 0.159, -H + 0.132, 0.137, 0.069, 0.086)
        box(interior, bright, a * (w + 0.087), cy - 0.159, -H + 0.192, 0.191, 0.071, 0.036, 0.017)
      }
    } else {
      box(root, skin, 0, -0.196, 0, width + 0.034, 0.253, length, 0.067)
      box(root, black, 0, -0.394, 0, width - 0.28, 0.167, length - 0.123, 0.062)
      for (const d of both) {
        box(root, lining, 0, 0, d * (H + 0.043), width, 0.199, 0.218, 0.048)
        for (const a of both)
          tube(root, d < 0 ? white : red, a * (w - 0.26), 0.416, d * (H + 0.062), 0.072, 0.083, 'z')
      }
    }
    for (const d of both)
      for (const a of both) {
        if (!train) roadWheel(car ? outer : root, a * (w - 0.09), rad - floor, wheelbase * d, a, rad)
        else
          for (const j of both) {
            const z = d * wheelbase + j * 0.721
            tube(root, black, a * 0.731, rad - 0.95, z, rad, 0.156, 'x', 32)
            tube(root, steel, a * 0.731, rad - 0.95, z, rad * 0.78, 0.19, 'x', 32)
            tube(root, black, a * 0.731, rad - 0.95, z, rad * 0.26, 0.211, 'x', 16)
            box(root, steel, a * 1.02, -0.559, d * wheelbase, 0.23, 0.155, 2.623, 0.061)
            tube(root, black, a * 0.98, -0.467, z, 0.199, 0.403)
          }
      }
  }
  if (air) {
    // Wing sections describe leading-edge sweep, chord taper, dihedral,
    // camber and washout in metres in the local aircraft coordinate system.
    const span = [15.77, 21.4, 8.46, 9.23, 5.3, 12.33][m],
      sweep = [4.4, 6.01, 2.35, 0.84, 0.21, 3.49][m],
      chord = [5.2, 6.71, 3.18, 2.78, 1.69, 3.98][m]
    const rivet = mat(0x555f6a, null, 37, 0.026),
      paint = mat(0xf09a2a, null, 37, 0.09),
      panel = mat(0xbac5cd, null, 68, 0.028, { side: T.DoubleSide })
    const wingTop = mat(0xe1e6e8, null, 55, 0.044, { side: T.DoubleSide }),
      wingBottom = mat(0x72828b, null, 65, 0.02, { side: T.DoubleSide })
    const port = lit(0xff3932),
      starboard = lit(0x09e9a4),
      strobe = lit(0xf4faff)
    // Smooth, continuous circular fuselage sections. The outside shell
    // is not rendered from the seated camera.
    const shellHeight = Math.max(h * 0.592, w * 0.706),
      shellCenter = h * 0.471
    const tailLen = w * 3.31,
      noseLen = w * 1.83
    const rings = [
      [-H - noseLen, 0.015, 0.78],
      [-H - noseLen * 0.97, 0.245, 0.804],
      [-H - noseLen * 0.86, 0.494, 0.824],
      [-H - noseLen * 0.71, 0.68, 0.867],
      [-H - noseLen * 0.44, 0.872, 0.932],
      [-H - noseLen * 0.22, 0.964, 0.976],
      [-H, 1, 1],
      [H, 1, 1],
      [H + tailLen * 0.19, 0.927, 1.076],
      [H + tailLen * 0.56, 0.621, 1.244],
      [H + tailLen * 0.89, 0.246, 1.477],
      [H + tailLen, 0.042, 1.57],
    ]
    const nSide = 44,
      verts = [],
      faces = []
    for (let i = 0; i < rings.length; i++) {
      let [z, r, y] = rings[i]
      for (let j = 0; j < nSide; j++) {
        let theta = (j * tau) / nSide
        verts.push(w * r * Math.sin(theta), shellCenter * y + shellHeight * r * Math.cos(theta), z)
        let a = i * nSide + j,
          b = i * nSide + ((j + 1) % nSide)
        if (i > 0) faces.push(a, b, a - nSide, b, b - nSide, a - nSide)
      }
    }
    skin.side = T.DoubleSide
    patch(outer, skin, verts, faces)
    for (let d of both) {
      for (let i = 0; i < bays; i++) {
        const z = front + i * pitch
        const pane = group(d * w, shellCenter + 0.027, z, outer)
        box(pane, black, 0, 0, 0, 0.057, winH * 0.957, winW * 0.92, 0.026)
        box(pane, tint, d * 0.029, 0, 0, 0.019, winH * 0.858, winW * 0.799, 0.009)
      }
      box(outer, stripe, d * w * 0.95, shellCenter - shellHeight * 0.279, 0, 0.048, 0.14, length + 0.03)
      function cockpit(u, level) {
        const theta = 0.04 + u * 1.085
        const v = level + 0.84 * u
        const i = Math.floor(v),
          ratio = v - i
        const [z0, r0, y0] = rings[i],
          [z1, r1, y1] = rings[i + 1]
        const r = r0 + (r1 - r0) * ratio + 0.028
        return [
          d * w * r * Math.sin(theta),
          shellCenter * (y0 + (y1 - y0) * ratio) + shellHeight * r * Math.cos(theta),
          z0 + (z1 - z0) * ratio,
        ]
      }
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 3; k++) {
          const a = j / 3 + k * 0.101,
            b = a + 0.101
          panelQuad(outer, black, cockpit(a, 2.53), cockpit(b, 2.53), cockpit(b, 3.463), cockpit(a, 3.463))
        }
      box(
        outer,
        skin,
        w * d * 1.164,
        h * 0.789,
        H + tailLen * 0.738,
        w * 2.44,
        0.123,
        w * 0.773,
        0.056,
      ).rotation.y = -d * 0.37
    }
    const fin = new T.Shape()
    fin.moveTo(0, 0)
    fin.lineTo(tailLen * 0.775, 0)
    fin.lineTo(tailLen * 0.96, h * 1.446)
    fin.lineTo(tailLen * 0.691, h * 1.446)
    fin.lineTo(tailLen * 0.338, h * 0.52)
    fin.closePath()
    const vertical = mesh(
      new T.ExtrudeGeometry(fin, { depth: 0.131, bevelEnabled: false }),
      stripe,
      0.065,
      h * 0.782,
      H + tailLen * 0.175,
      outer,
    )
    vertical.rotation.y = -pi / 2
    for (let d of both) {
      const wing = group(d * (w - 0.063), 0.128, -chord * (jet ? 0.083 : 0.29), root, true)
      const point = (u, v, side = 1) => {
        let C = chord * (1 - u * 0.74)
        return [
          d * span * u,
          span * (0.064 * u + 0.012 * u * u) + side * C * (0.022 + 0.059 * Math.sin(Math.sqrt(v) * pi)),
          u * sweep + C * v,
        ]
      }
      // Each tessellated ribbon follows the cambered surface.
      function ribbon(target, material, u0, u1, v0, v1, y = 0, side = 1, nx = 1, ny = 1, origin = [0, 0, 0]) {
        const pos = [],
          idx = []
        for (let i = 0; i <= nx; i++)
          for (let j = 0; j <= ny; j++) {
            const [x0, y0, z0] = point(u0 + (i * (u1 - u0)) / nx, v0 + (j * (v1 - v0)) / ny, side)
            pos.push(x0 - origin[0], y0 + y - origin[1], z0 - origin[2])
            const k = i * (ny + 1) + j
            if (i < nx && j < ny) idx.push(k, k + 1, k + ny + 1, k + 1, k + ny + 2, k + ny + 1)
          }
        material.side = T.DoubleSide
        return patch(target, material, pos, idx)
      }
      ribbon(wing, wingTop, 0, 1, 0, 0.772, 0, 1, 4, 28)
      ribbon(wing, wingBottom, 0, 1, 0, 0.776, 0, -1, 4, 24)
      ribbon(wing, panel, 0, 1, 0.001, 0.096, 0.007, 1, 4, 14)
      ribbon(wing, panel, 0, 1, 0.752, 0.773, 0.006)
      for (let v of [0.098, 0.254, 0.646, 0.751]) ribbon(wing, rivet, 0, 1, v, v + 0.002, 0.003)
      for (let i = 1; i < 16; i++) {
        const u = i * 0.0625
        ribbon(wing, rivet, u, u + 0.00048, 0, 0.773, 0.004, 1, 1, 25)
        for (let v of [0.222, 0.241, 0.268, 0.632])
          if (i < 10) tube(wing, rivet, ...point(u + 0.002, v), 0.008, 0.009, 'y', 6)
      }
      ribbon(wing, paint, 0.061, 0.35, 0.335, 0.344, 0.009)
      ribbon(wing, paint, 0.063, 0.066, 0.34, 0.568, 0.009, 1, 1, 8)
      for (let i = 0; i < 5; i++) {
        const u0 = i * 0.2 + 0.0006,
          u1 = u0 + 0.198
        let anchor = point(u0, 0.772)
        const flap = group(...anchor, wing, true)
        ribbon(flap, i === 4 ? wingTop : panel, u0, u1, 0.772, 1, -0.003, 1, 1, 3, anchor)
        const pivot = point(u0 + 0.097, 0.71, -1)
        ball(wing, panel, ...pivot, 0.087, 0.11, chord * 0.22 * (1 - u0 * 0.74))
        updates.push((s) => (flap.rotation.x = i < 4 ? s.flaps * 0.42 : 0.018 * Math.sin(s.t + d)))
      }
      const tip = group(d * span, span * 0.076, sweep, wing)
      tip.rotation.z = -d * 0.38
      const finH = span * 0.092
      const geoFin = new T.Shape()
      geoFin.moveTo(0, 0)
      geoFin.lineTo(chord * 0.259, 0)
      geoFin.lineTo(chord * 0.317, finH)
      geoFin.lineTo(chord * 0.202, finH)
      geoFin.lineTo(0.035, finH * 0.136)
      geoFin.closePath()
      let winglet = mesh(
        new T.ExtrudeGeometry(geoFin, { depth: 0.061, bevelEnabled: false }),
        stripe,
        0,
        0,
        0,
        tip,
      )
      winglet.rotation.y = -pi / 2
      ball(tip, d < 0 ? port : starboard, 0, 0.023, 0.018, 0.063, 0.065, 0.097)
      ball(tip, strobe, 0, finH, 0.251 * chord, 0.035, 0.034, 0.061)
      updates.push((s) => {
        strobe.color.setScalar(s.t % 1.28 < 0.102 ? 1 : 0.185)
        wing.rotation.z =
          d *
          (0.038 * Math.min(1, s.altitude / 170) +
            (0.009 + 0.014 * s.turbulence) * Math.sin(s.t * 2.43 + d) * Math.min(1, s.speed / 50))
      })
      // Nacelle with lip, recessed fan and rotating blades.
      const R = prop ? 0.328 : jet ? 0.867 : 0.465
      const eng = group(
        d * span * (prop ? 0.247 : 0.293),
        prop ? 0.189 : -R * 0.726,
        prop ? 0.023 : sweep * 0.257 - chord * 0.105,
        wing,
      )
      box(eng, panel, 0, R * 0.664, R * 0.479, 0.206, 1.338 * R, 2.13 * R, 0.071)
      tube(eng, skin, 0, 0, 0, R * 0.76, 2.193 * R, 'z', 32, R)
      tube(eng, steel, 0, 0, -1.141 * R, R, R * 0.251, 'z', 32, R * 0.981)
      tube(eng, black, 0, 0, -1.278 * R, R * 0.904, R * 0.081, 'z', 32)
      tube(eng, black, 0, 0, R * 1.28, R * 0.594, R * 0.376, 'z', 32, R * 0.672)
      tube(eng, rivet, 0, 0, R * 1.536, R * 0.196, R * 0.556, 'z', 24, R * 0.427)
      const fan = group(0, 0, -1.322 * R, eng, true)
      for (let i = 0; i < 12; i++)
        box(fan, steel, 0, 0, 0, 1.74 * R, 0.072 * R, 0.038, 0.009).rotation.z = (i * pi) / 12
      tube(fan, black, 0, 0, -R * 0.154, 0.26 * R, 0.288 * R, 'z', 22, 0.095 * R)
      if (prop) {
        for (let i = 0; i < 3; i++) {
          const blade = group(0, 0, -0.127, fan)
          blade.rotation.z = (i * pi) / 3
          box(blade, black, 0, 0, 0, 2.072, 0.092, 0.037, 0.017)
          for (let d of both) box(blade, LED, d * 1.006, 0, 0, 0.062, 0.093, 0.037, 0.018)
        }
      }
      updates.push((s) => (fan.rotation.z = d * s.t * (s.speed < 0.1 ? 1.54 : 27)))
    }
    for (let d of [-1, 0, 1]) {
      const legs = group(d * w * 0.961, -0.211, d === 0 ? -H * 0.885 : H * 0.278, root, true)
      tube(legs, steel, 0, -1.08, 0, 0.092, 2.154)
      bar(legs, bright, [0, -1.87, 0], [0, 0, 0.493], 0.064)
      for (let a of both) roadWheel(legs, a * 0.143, -2.012, 0, a, 0.377)
      updates.push((s) => {
        legs.scale.y = 0.04 + 0.96 * s.gear
        legs.visible = s.gear > 0.03
      })
    }
  }
  // Collapse static assemblies without discarding independent hinges,
  // sliding shades, heads, propellers, wheel hubs or control surfaces.
  const moving = new Set(dynamic),
    coloured = new Set(packShapes)
  const clothAndSkin = mat(0xffffff, null, 13, 0.12, { vertexColors: true })
  clothAndSkin.emissive.set(0x2e2421)
  const raw = new Set(),
    built = new Set()
  function compact(group) {
    const sets = new Map(),
      vertexColors = coloured.has(group)
    const inverse = new T.Matrix4().copy(group.matrixWorld).invert()
    function gather(node) {
      if (node !== group && moving.has(node)) return
      for (const child of [...node.children]) gather(child)
      if (node === group || !node.isMesh) return
      const material = vertexColors ? clothAndSkin : node.material
      if (!sets.has(material)) sets.set(material, [])
      sets.get(material).push(node)
      node.removeFromParent()
      raw.add(node.geometry)
    }
    gather(group)
    for (const [material, nodes] of sets) {
      let count = 0,
        size = 0
      for (const node of nodes) {
        const g = node.geometry
        count += g.attributes.position.count
        size += g.index ? g.index.count : g.attributes.position.count
      }
      const pos = new Float32Array(count * 3),
        nor = new Float32Array(count * 3),
        tex = new Float32Array(count * 2)
      const col = vertexColors ? new Float32Array(count * 3) : null
      const indices = count > 65535 ? new Uint32Array(size) : new Uint16Array(size)
      let off = 0,
        base = 0
      const v = new V(),
        N = new T.Matrix3(),
        M = new T.Matrix4()
      for (const node of nodes) {
        const g = node.geometry,
          b = g.attributes,
          C = node.material.color
        M.multiplyMatrices(inverse, node.matrixWorld)
        N.getNormalMatrix(M)
        for (let i = 0; i < b.position.count; i++) {
          v.fromBufferAttribute(b.position, i)
            .applyMatrix4(M)
            .toArray(pos, off * 3 + i * 3)
          v.fromBufferAttribute(b.normal, i)
            .applyNormalMatrix(N)
            .toArray(nor, off * 3 + i * 3)
          if (vertexColors) C.toArray(col, off * 3 + i * 3)
        }
        if (b.uv) tex.set(b.uv.array, off * 2)
        if (g.index) for (let i = 0; i < g.index.count; i++) indices[base++] = off + g.index.array[i]
        else for (let i = 0; i < b.position.count; i++) indices[base++] = off + i
        off += b.position.count
      }
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.BufferAttribute(pos, 3))
      geo.setAttribute('normal', new T.BufferAttribute(nor, 3))
      geo.setAttribute('uv', new T.BufferAttribute(tex, 2))
      if (vertexColors) geo.setAttribute('color', new T.BufferAttribute(col, 3))
      geo.setIndex(new T.BufferAttribute(indices, 1))
      mesh(geo, material, 0, 0, 0, group)
      built.add(geo)
    }
  }
  root.updateWorldMatrix(true, true)
  compact(root)
  dynamic.forEach(compact)
  raw.forEach((g) => g.dispose())
  raw.clear()
  geo.clear()
  function trimTree(node) {
    for (const c of [...node.children]) trimTree(c)
    if (node.isGroup && node.children.length === 0 && node !== root && !moving.has(node))
      node.removeFromParent()
  }
  trimTree(root)
  if (seatModel) {
    for (const o of [...seatModel.children]) {
      if (!o.isMesh) continue
      seatModel.remove(o)
      const batch = new T.InstancedMesh(o.geometry, o.material, seatPositions.length)
      batch.frustumCulled = false
      batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
      chairMeshes.push(batch)
      seatModel.add(batch)
    }
    const M = new T.Matrix4()
    let lastYaw = 99,
      lastSeat = ''
    updates.push((s) => {
      if (s.camera !== 'seat' && s.camera !== 'window') return
      if (lastSeat === s.seat && Math.abs(lastYaw - s.yaw) < 0.04) return
      const sx = Math.cos(s.yaw),
        sz = -Math.sin(s.yaw)
      lastYaw = s.yaw
      lastSeat = s.seat
      let n = 0
      for (const v of seatPositions) {
        const dx = v.x - eye.x,
          dz = v.z - eye.z
        if (dx * sx + dz * sz < Math.hypot(dx, dz) * 0.16 - 0.92) continue
        M.makeTranslation(v.x, v.y, v.z)
        for (const batch of chairMeshes) batch.setMatrixAt(n, M)
        n++
      }
      for (const batch of chairMeshes) {
        batch.count = n
        batch.instanceMatrix.needsUpdate = true
      }
    })
  }
  if (!car && !air) {
    // Small, slowly curling columns of steam soften the rim of the cup.
    const mist = lit(0xf6dfc9, maps.veil, {
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.112,
      depthWrite: false,
    })
    const I = 19,
      verts = [],
      uv = [],
      idx = []
    for (let j = 0; j < 2; j++)
      for (let i = 0; i <= I; i++) {
        let n = verts.length / 3
        verts.push(0, (i / I) * 0.174, -0.05, 0, (i / I) * 0.174, 0.05)
        uv.push(0, i / I, 1, i / I)
        if (i < I) idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2)
      }
    const steam = patch(table, mist, verts, idx, uv)
    built.add(steam.geometry)
    steam.position.set(mug.position.x, 0.108, mug.position.z)
    const pos = steam.geometry.attributes.position
    updates.push((s) => {
      if (!table.visible) return
      const t = s.t * 1.774
      for (let j = 0; j < 2; j++)
        for (let i = 0; i <= I; i++) {
          const a = i / I,
            n = (j * (I + 1) + i) * 2
          const swirl = 0.009 * Math.cos(t - a * 9 + j * 5) + 0.012 * Math.sin(t * 0.62 - a * 7 + j * 2)
          const offset = (j - 0.5) * 0.019 + (0.48 + a) * swirl
          const spread = 0.013 + a * 0.028
          pos.setZ(n, offset - spread)
          pos.setZ(n + 1, offset + spread)
        }
      pos.needsUpdate = true
    })
    const halo = new T.SpriteMaterial({
      map: maps.veil,
      color: 0xffad50,
      transparent: true,
      opacity: 0.27,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
    const lightGlow = new T.Sprite(halo)
    mats.push(halo)
    lightGlow.position.set(-0.182, -0.03, 0)
    lightGlow.scale.setScalar(0.264)
    lamp.add(lightGlow)
    updates.push((s) => {
      lightGlow.visible = !!s.reading
    })
  }
  const fabricCurves = curtains.map(([obj, tie, cloth, dir]) => {
    const pos = obj.children.find((o) => o.material === linen).geometry.attributes.position
    return { pos, initial: pos.array.slice(), dir }
  })
  let lastCurtain = -1
  function update(s, dt) {
    const internal = s.camera === 'seat' || s.camera === 'window'
    interior.visible = internal
    outer.visible = !internal
    const side = s.seat === 'left' ? -1 : 1
    const floor = s.seat === 'lower' ? 0 : deck
    const z =
      s.seat === 'front'
        ? front
        : s.seat === 'rear'
          ? rear
          : s.seat === 'bed' && camper
            ? rear - (car ? 0.278 : 0)
            : rightSeat
    const sleep = s.seat === 'bed'
    const x =
      s.seat === 'aisle'
        ? 0
        : sleep
          ? w - 0.67
          : train && (s.seat === 'front' || s.seat === 'rear')
            ? w * 0.554
            : side * sx
    eye.set(x, (sleep ? 0.887 : cy) + floor - 0.095 * s.recline, z + 0.162 * s.recline + (sleep ? 0.414 : 0))
    if (s.seat === 'rear') eye.z = H - Math.min(0.29, pitch * 0.5 - 0.326)
    const angle = side < 0 ? pi : 0
    for (const back of swivel) back.rotation.x = 0.108 + s.recline * 0.342
    const blind = air ? s.shade : curtains.length && Math.abs(z) < 0.01 ? 0 : s.curtain
    for (const [shade, dir, level] of shades) {
      shade.visible = blind > 0.001 && dir === side && level * deck === floor
      shade.position.z = (z - (express ? 0.065 : 0)) * side
      shade.scale.y = Math.max(0.001, (winH + 0.114) * blind)
    }
    if (lastCurtain !== s.curtain) {
      for (const { pos, initial, dir } of fabricCurves) {
        // Pull the gathered waist flat when the tie is released.
        for (let i = 0; i < pos.count; i++) {
          const f = (i % 37) / 36
          pos.setZ(i, initial[i * 3 + 2] * (1 - s.curtain) - dir * f * s.curtain)
        }
        pos.needsUpdate = true
      }
      lastCurtain = s.curtain
    }
    for (const [g, tie, cloth, dir] of curtains) {
      g.scale.z = 0.208 + (winW * 0.5 - 0.112) * s.curtain
      tie.visible = s.curtain < 0.12
      g.rotation.z = Math.sin(s.t * 2.4 + dir) * (0.007 + 0.012 * Math.min(1, s.speed / 90))
    }
    table.visible = !!s.tray && !sleep && s.seat !== 'front' && s.seat !== 'rear'
    table.position.set(
      side * (w - margin - 0.026),
      floor + (air ? Math.min(cy - 0.282, 0.801) : insetHeight),
      z - side * tableDepth * 0.244,
    )
    table.rotation.y = angle
    if (car) {
      table.position.set(0.086, seatY + 0.116, z - 0.32)
      table.rotation.y = 0
      table.scale.set(0.672, 0.68, 0.693)
    }
    coffee.rotation.x = 0.018 * Math.sin(s.t * 2.67) + Math.sin(s.t * 7.257) * 0.013
    coffee.rotation.z = 0.027 * Math.sin(s.t * 2)
    lamp.position.set(
      side * (w - margin - 0.023),
      floor + cy + winH * (express || bus ? 0.26 : 0.36),
      z - side * (winW * 0.5 + (express ? 0.001 : 0.043)),
    )
    lamp.rotation.y = angle
    lampLens.color.setHex(s.reading ? 0xffe3a5 : 0x37322b)
    bulb.position.set(side * (w - 0.38), floor + cy + winH * 0.41, z - side * winW * 0.415)
    bulb.intensity = (s.reading ? 0.66 : 0) + s.light * 0.367
    LED.color.setRGB(s.light, 0.641 * s.light, 0.315 * s.light)
    for (const [a, v] of lights) a.emissiveIntensity = v * (0.078 + 1.18 * s.light)
    for (const { p, head, seed, pose, driver, standing, x, z } of actors) {
      const dx = x - eye.x,
        dz = z - eye.z
      p.visible =
        (driver ||
          seed <
            s.passengers *
              (air && s.phase === 'Boarding' ? Math.min(1, 0.035 + s.flightClock * 0.101) : 1)) &&
        dx * dx + dz * dz > 0.251
      if (!p.visible) continue
      head.rotation.y = driver
        ? 0.092 * Math.sin(s.t * 0.811)
        : pose === 3
          ? -Math.sign(x) * 0.871
          : Math.sin(s.t * 0.683 + seed * 17) * 0.144
      head.rotation.x = pose === 1 || pose === 2 ? -0.345 : Math.sin(s.t * 0.657 + seed * 10) * 0.046
      p.rotation.z = (standing ? 0.023 : 0.008) * Math.sin(s.t * 1.44 + seed) + 0.012 * s.flash
    }
    for (const fn of updates) fn(s)
  }
  if (train || bus || air) {
    const plant = (lounge || sleeper || old || camper) && !air
    const prop = models[plant ? 'pot' : 'bin'].clone()
    prop.scale.multiplyScalar(plant ? 0.245 : air ? 0.135 : 0.184)
    prop.rotation.y = plant ? 0.73 : -0.47
    prop.position.set(
      -Math.min(tableWidth * 0.5, plant ? 0.101 : 0.237),
      plant || air ? 0.002 : 0.055,
      air ? tableDepth * 0.22 : plant ? 0.307 : 0.208,
    )
    table.add(prop)
  }
  update(state, 0)
  return {
    eye,
    width,
    height,
    length,
    update,
    dispose() {
      root.removeFromParent()
      root.traverse((o) => {
        if (o.isInstancedMesh) o.dispose()
      })
      built.forEach((g) => g.dispose())
      built.clear()
      chairMeshes.forEach((a) => a.dispose())
      mats.forEach((a) => a.dispose())
      maps.dispose()
    },
  }
}
