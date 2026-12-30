import { maps, roadside } from './detail.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { clamp, lerp, mod, smooth, speeds, regions } from './catalog.js'
import { bend } from './world.js'
const TAU = 2 * Math.PI
export const tunnelAt = (s) => [0, 1, 3, 6, 7, 8, 10, 11, 16, 19].includes(s.region) && s.kind !== 'plane'
export const isCity = (s) => s.region >= 10 && s.region <= 13
export const gap = (s) => (s.stops === 'Frequent' ? 750 : s.stops === 'Scheduled' ? 1690 : 3950)
export const station = (s) => gap(s) * 0.62
export const light = (s, x) => mod(s.t + Math.round((x - 102) / 252) * 11, 31) < 9
export function drive(s, dt, keys) {
  let train = s.kind === 'train',
    road = !train,
    city = isCity(s),
    d = s.distance
  const cruise =
    (speeds[s.kind][s.model] / 3.6) *
    (city ? (train ? 0.75 : 0.53) : 1) *
    s.rate *
    (1 - 0.16 * s.rain - 0.27 * s.snow)
  let goal = cruise * (1 - 0.12 * Math.sin(d / 93) ** 2)
  let wait = s.dwellRemaining > 0
  if (wait) {
    s.dwellRemaining -= dt
    goal = 0
  } else if (s.stops !== 'Never' && s.kind !== 'car') {
    const end = station(s) + Math.ceil((d - station(s) - 0.01) / gap(s)) * gap(s),
      left = end - d
    if (end !== s.lastStop && !(tunnelAt(s) && mod(end, 2700) > 1240 && mod(end, 2700) < 1580)) {
      goal = Math.min(goal, Math.sqrt(Math.max(0.12, 2 * (train ? 1.55 : 2.4) * left)))
      if (left < Math.max(0.55, s.speed * dt) && s.speed < 3) {
        s.lastStop = end
        s.dwellRemaining = s.dwell
        goal = 0
        s.speed = 0
      }
    }
  }
  if (road && city) {
    let cross = 102 + Math.ceil((d + 5 - 102) / 252) * 252
    if (light(s, cross) && cross - d > 6)
      goal = Math.min(goal, Math.sqrt(Math.max(0, (cross - d - 9.5) * 6.6)))
  }
  if (s.manual && s.kind === 'car') {
    let steer = (keys.has('d') ? 1 : 0) - (keys.has('a') ? 1 : 0)
    s.steer = clamp(s.steer + steer * dt * 3.2, -0.64, 3.9)
    goal = keys.has('w') ? 52 : keys.has('s') ? 0 : Math.max(0, s.speed - dt * 0.74)
  } else s.steer = lerp(s.steer, 0, Math.min(1, dt * 3))
  let delta = goal - s.speed
  s.speed = Math.max(
    0,
    s.speed +
      clamp(delta, -dt * (s.manual ? 7 : train ? 1.91 : 4), dt * (train ? 1.14 : s.manual ? 4 : 2.64)),
  )
}
export function transit(scene) {
  const root = new T.Group()
  scene.add(root)
  // Reusable meshes. Each repeated object has one draw for its shell and
  // a second one, where necessary, for its light sources.
  const batches = {},
    dummy = new T.Object3D()
  const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.17 })
  const lamps = new T.MeshBasicMaterial({ vertexColors: true })
  function model(id, n, build) {
    const bits = [[], []]
    function piece(geo, x, y, z, col, lit = false, rot = 0) {
      if (geo.index) {
        let tmp = geo.toNonIndexed()
        geo.dispose()
        geo = tmp
      }
      geo.rotateZ(rot)
      geo.translate(x, y, z)
      const c = new T.Color(col),
        cbuf = new Float32Array(3 * geo.attributes.position.count)
      for (let i = 0; i < cbuf.length; i += 3) c.toArray(cbuf, i)
      geo.setAttribute('color', new T.BufferAttribute(cbuf, 3))
      bits[+lit].push(geo)
    }
    const box = (x, y, z, w, h, l, c, r = 0, lit = false) =>
      piece(r ? new RoundedBoxGeometry(w, h, l, 1, r) : new T.BoxGeometry(w, h, l), x, y, z, c, lit)
    const rod = (x, y, z, r, h, c, axis = false, lit = false) =>
      piece(new T.CylinderGeometry(r, r, h, 10), x, y, z, c, lit, axis ? Math.PI / 2 : 0)
    function beam(a, b, r, c) {
      const v = new T.Vector3(...b).sub(new T.Vector3(...a)),
        g = new T.CylinderGeometry(r, r, v.length(), 6)
      g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()))
      piece(g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, c)
    }
    build(box, rod, beam)
    batches[id] = bits
      .map((arr, i) => {
        if (!arr.length) return null
        const g = mergeGeometries(arr),
          m = new T.InstancedMesh(g, i ? lamps : mat, n)
        arr.forEach((b) => b.dispose())
        m.frustumCulled = false
        m.count = 0
        root.add(m)
        return m
      })
      .filter(Boolean)
  }
  model('brakes', 38, (b) => {
    for (let q of [-1, 1]) b(q * 0.657, 0.77, 0, 0.52, 0.147, 0.052, 0xff3021, 0.024, true)
  })
  model('streak', 42, (b) => {
    for (let q of [-1, 1])
      for (let i = 0; i < 8; i++)
        b(q * 0.63, 0.063, i * 0.24, 0.48 - i * 0.04, 0.006, 0.162, 0xf62b28, 0, true)
  })
  model('spray', 38, (b, r) => {
    for (let i = 0; i < 47; i++)
      r(
        (i % 2 ? 1 : -1) * (1.12 + Math.random() * 0.55),
        0.06 + Math.random() * 0.59,
        Math.random() * 2,
        0.026 + Math.random() * 0.025,
        0.064,
        0xbdd0d8,
        false,
        true,
      )
  })
  for (const id of ['streak', 'spray'])
    for (const m of batches[id]) {
      m.material = lamps.clone()
      m.material.transparent = true
      m.material.opacity = id === 'streak' ? 0.24 : 0.41
      m.material.depthWrite = false
    }
  // Short steel through-truss spans over the lake and gorge corridors.
  // Every cross member is placed relative to the local track tangent.
  model('truss', 30, (b, r) => {
    for (const x of [-8.18, 8.18]) {
      b(x, 4.13, 0, 0.27, 8.38, 0.32, 0x963e2b)
      for (const y of [0.56, 7.95]) b(x, y, 0, 0.32, 0.41, 8.23, 0x91432f)
      for (const dir of [-1, 1]) b(x, 1.09, dir * 2.04, 0.12, 0.1, 4.16, 0xddae78)
      b(x, 3.99, 0, 0.34, 0.18, 0.38, 0xebac65)
      for (let i = 0; i < 6; i++) b(x, 1.22 + i * 1.21, 0, 0.34, 0.04, 0.37, 0x442a25)
    }
    b(0, 8.06, 0, 16.46, 0.35, 0.32, 0x80332a)
    for (let x of [-6, 6]) b(x, 7.82, 0, 0.48, 0.16, 0.3, 0xffcc78, 0, true)
  })
  for (const sign of [-1, 1])
    model('brace' + sign, 48, (b, r, beam) => {
      for (const x of [-8.18, 8.18]) {
        beam([x, 0.71, -sign * 4.06], [x, 7.96, sign * 4.06], 0.145, 0xa14d32)
        beam([x, 7.94, sign * 4], [x * 0.7, 7.94, -sign * 4], 0.081, 0x69382e)
      }
    })
  model('busStop', 3, (b, r) => {
    b(8.15, 0.12, 0, 1.67, 0.22, 14, 0xada698)
    for (let z of [-2, 2]) b(8.64, 1.49, z, 0.08, 2.72, 0.11, 0x364247)
    b(8.69, 1.7, 0, 0.07, 1.67, 4.37, 0x32474c)
    b(8.35, 0.69, 0, 0.62, 0.09, 3.89, 0x754932)
    b(8.18, 2.85, 0, 1.68, 0.16, 4.63, 0x28393a)
    b(7.81, 2.77, 0, 0.09, 0.044, 3.91, 0xffdb89, 0, true)
    r(7.79, 1.63, -3.12, 0.048, 3.25, 0x667482)
    b(7.8, 3.1, -3.13, 0.09, 0.75, 0.73, 0x1669a3, 0.043)
    b(7.741, 3.1, -3.13, 0.048, 0.27, 0.42, 0xfff7d4)
  })
  const boardCanvas = document.createElement('canvas')
  boardCanvas.width = 512
  boardCanvas.height = 96
  const boardTex = new T.CanvasTexture(boardCanvas)
  boardTex.colorSpace = T.SRGBColorSpace
  const board = new T.Mesh(new T.PlaneGeometry(3.7, 0.694), new T.MeshBasicMaterial({ map: boardTex }))
  board.rotation.y = -Math.PI / 2
  root.add(board)
  let previousStation = ''
  function placeBoard(x, y, z) {
    const title = regions[savedRegion].toUpperCase()
    if (previousStation !== title) {
      const g = boardCanvas.getContext('2d')
      g.fillStyle = '#163239'
      g.fillRect(0, 0, 512, 96)
      g.strokeStyle = '#e0ab6c'
      g.lineWidth = 4
      g.strokeRect(3, 3, 506, 90)
      g.fillStyle = '#ffefcf'
      g.font = 'bold 34px Arial'
      g.textAlign = 'center'
      g.fillText(title, 256, 61, 474)
      boardTex.needsUpdate = true
      previousStation = title
    }
    board.visible = true
    board.position.set(bend(d, z) + x, y, z)
    board.rotation.y = -Math.PI / 2 + Math.atan(bend(d, z + 0.5) - bend(d, z - 0.5))
  }
  let savedRegion = 0
  model('tie', 1100, (b) => b(0, 0.068, 0, 2.75, 0.124, 0.22, 0x6b5747))
  model('wire', 70, (b, r) => {
    for (const x of [-2.6, 7.15]) {
      b(x, 3.64, 0, 0.14, 7.28, 0.17, 0x635f5a)
      b(x, 0.45, 0, 0.31, 0.9, 0.37, 0x847e70)
      b(x, 5.92, 0, 0.28, 0.17, 0.27, 0xd8b18a)
    }
    b(2.3, 7.23, 0, 10, 0.18, 0.19, 0x706459)
    for (const x of [0, 4.6]) {
      b(x, 6.77, 0, 0.05, 1, 0.06, 0x3e4144)
      b(x, 6.3, 0, 1, 0.055, 0.05, 0x755746)
    }
  })
  model('station', 40, (b, r) => {
    b(7.8, 0.45, 0, 2.9, 0.9, 5, 0x8d897e)
    b(6.45, 0.91, 0, 0.18, 0.022, 5, 0xffb242)
    b(7.9, 2.49, 0, 0.16, 3.1, 0.14, 0x434c50)
    b(7.8, 4, 0, 3, 0.19, 5, 0x505150)
    b(7.45, 3.87, 0, 0.19, 0.064, 3.8, 0xffe6aa, 0, true)
    b(8.12, 1.31, 0, 0.63, 0.14, 2.7, 0x764b3f)
  })
  model('railSignal', 25, (b, r) => {
    r(-2.29, 1.65, 0, 0.058, 3.3, 0x72695c)
    b(-2.29, 3, 0, 0.44, 1.16, 0.31, 0x22201f, 0.1)
    b(-2.29, 3.33, 0, 0.21, 0.22, 0.34, 0x58ff9d, 0.07, true)
    b(-2.29, 2.68, 0, 0.21, 0.22, 0.34, 0x5e261f, 0.07)
  })
  for (let i = 0; i < 2; i++)
    model('bus' + i, 24, (b, r) => {
      const l = i ? 16.75 : 10.8,
        w = i ? 3 : 2.5
      b(0, 1.95, 0, w, 2.81, l, i ? 0xd8d6c4 : 0xccb06c, 0.14)
      b(0, 2.39, 0, w + 0.015, 1.13, l + 0.03, 0x18303a, 0.1)
      b(0, 1.63, 0, w + 0.025, 0.21, l - 0.15, i ? 0x954324 : 0x15344a)
      b(0, 0.72, 0, w - 0.11, 0.55, l - 0.2, 0x282931)
      b(0, 3.36, 0, w - 0.33, 0.2, l - 0.3, 0x787f81, 0.08)
      for (let a of [-1, 1]) {
        for (let j = -3; j <= 3; j++) {
          const z = (j * l) / 8
          b(a * w * 0.5, 2.4, z, 0.039, 1.14, 0.089, 0x343940)
          b(a * (w * 0.5 + 0.013), 2.88, z + 0.33, 0.02, 0.044, 0.58, 0xffcc81, 0, true)
          if (j % 2 === 0) {
            b(a * (w * 0.5 + 0.014), 2.39, z + 0.42, 0.018, 0.31, 0.23, 0x815846, 0.008)
            b(a * (w * 0.5 + 0.014), 2.04, z + 0.42, 0.017, 0.39, 0.58, 0x393b4c)
          }
        }
        for (let d of [-1, 1]) r(0, 0.46, d * (l * 0.5 - 1.89), 0.456, w + 0.08, 0x151619, true)
        b(a * 0.81, 1.13, -l * 0.5, 0.32, 0.15, 0.045, 0xffe7b2, 0, true)
        b(a * 0.84, 1.17, l * 0.5, 0.22, 0.16, 0.045, 0xff3d29, 0, true)
      }
    })
  for (let i = 0; i < 5; i++)
    model('car' + i, 28, (b, r) => {
      let c = [0xd2d3d8, 0x516682, 0xa32d24, 0x303840, 0xb59f7c][i],
        truck = i === 4
      b(0, 0.61, 0, 1.88, 0.71, 4.4, c, 0.19)
      b(0, 1.08, 0.15, 1.68, 0.73, 2.74, 0x203441, 0.25)
      b(0, 1.41, 0.22, 1.56, 0.13, 2.17, c, 0.063)
      b(0, 0.51, -2.2, 1, 0.28, 0.044, 0x1f2122, 0.012)
      b(0, 0.58, 2.204, 0.53, 0.14, 0.02, 0xd5cab9)
      if (truck) b(0, 1.42, 1.66, 2.05, 2.55, 3.1, 0x9ca3a2, 0.11)
      for (let a of [-1, 1]) {
        b(a * 0.834, 1.13, 0.25, 0.037, 0.55, 0.1, 0x15171b)
        for (let d of [-1, 1]) {
          r(a * 0.84, 0.334, d * 1.38, 0.334, 0.23, 0x16181a, true)
          r(a * 0.96, 0.334, d * 1.38, 0.204, 0.014, 0x9ea1a5, true)
        }
        b(a * 0.61, 0.72, -2.185, 0.456, 0.109, 0.073, 0xffefc3, 0.028, true)
        b(a * 0.66, 0.74, truck ? 3.218 : 2.18, 0.49, 0.097, 0.075, 0xff2413, 0.021, true)
        b(a * 0.9, 1.02, -0.75, 0.27, 0.14, 0.19, c, 0.044)
      }
    })
  model('lights', 78, (b, r) => {
    r(0, 3.25, 0, 0.077, 6.5, 0x535c68)
    b(-0.69, 6.46, 0, 1.48, 0.089, 0.14, 0x667577)
    b(-1.48, 6.46, 0, 0.71, 0.15, 0.33, 0x40464d)
    b(-1.48, 6.36, 0, 0.61, 0.024, 0.274, 0xffdc9a, 0, true)
  })
  model('walker', 64, (b, r) => {
    r(0, 1.61, 0, 0.119, 0.25, 0xae7660)
    b(0, 1.725, 0, 0.258, 0.096, 0.26, 0x352c29, 0.045)
    b(0, 1.1, 0, 0.45, 0.734, 0.3, 0x9b5c3e, 0.08)
    for (let a of [-1, 1]) {
      b(a * 0.105, 0.38, a * 0.073, 0.159, 0.77, 0.16, 0x30313f)
      b(a * 0.243, 1.113, 0, 0.1, 0.61, 0.147, 0x644f41)
    }
  })
  for (let red of [0, 1])
    model('cross' + red, 8, (b, r) => {
      r(7.92, 2.83, 0, 0.082, 5.67, 0x525662)
      b(4.5, 5.55, 0, 7, 0.133, 0.14, 0x464746)
      for (let x of [1.75, 5.25]) {
        b(x, 4.98, 0, 0.52, 1.2, 0.34, 0x252623, 0.065)
        b(x, red ? 5.33 : 4.63, 0, 0.267, 0.259, 0.36, red ? 0xff210e : 0x40ffa7, 0.081, true)
      }
      for (let i = -7; i <= 7; i++) b(i, 0.04, 0, 0.53, 0.012, 2.6, 0xd5d4c8)
    })
  model('guard', 260, (b, r) => {
    b(0, 0.46, 0, 0.11, 0.845, 0.1, 0x5f5f5a)
    b(0, 0.644, 0, 0.114, 0.215, 7.58, 0x8a8e8f)
    b(0, 0.9, 0, 0.11, 0.128, 0.11, 0xffd38d, 0, true)
  })
  model('tunnel', 52, (b, r) => {
    for (let x of [-7.92, 7.92]) {
      b(x, 3.3, 0, 0.57, 6.9, 6.45, 0x242627)
      b(x, 1, 0, 0.69, 0.32, 6.46, 0x646361)
      b(x * 0.94, 4.15, 0, 0.19, 0.12, 1.55, 0xffbd69, 0, true)
    }
    b(0, 6.82, 0, 16.52, 0.7, 6.45, 0x202225)
  })
  model('terminal', 25, (b, r) => {
    b(22, 3.3, 0, 5, 7, 9, 0x696b76)
    b(21.9, 4, 0, 5.2, 3.32, 9, 0x234459)
    b(22, 7, 0, 6.4, 0.46, 9, 0xb0aeb1)
    b(19.24, 4, 0, 0.2, 4, 0.19, 0x798795)
    b(19.2, 5.2, 0, 0.21, 0.077, 6, 0xffd394, 0, true)
  })
  model('runway', 120, (b, r) => {
    for (let x of [-17, 17]) b(x, 0.115, 0, 0.21, 0.22, 0.21, 0xffc366, 0, true)
    b(0, 0.049, 0, 0.37, 0.023, 9, 0xd7d6ce)
  })
  // Textured continuous strips with precisely shared sample locations.
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  let ctx = canvas.getContext('2d'),
    data = ctx.createImageData(256, 256)
  for (let i = 0; i < data.data.length; i += 4) {
    let v = 155 + Math.random() * 100
    data.data.set([v, v, v, 255], i)
  }
  ctx.putImageData(data, 0, 0)
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.anisotropy = 4
  const ribbons = []
  function strip(type, x, w, y, c, rough = 1, spec = 0) {
    let g = new T.PlaneGeometry(1, 1, 1, 400).rotateX(-Math.PI / 2),
      a = g.attributes.position,
      uv = g.attributes.uv
    let m = new T.Mesh(
      g,
      new T.MeshStandardMaterial({ color: c, map, metalness: spec, roughness: rough, side: T.DoubleSide }),
    )
    m.frustumCulled = false
    root.add(m)
    ribbons.push({ m, type, x, w, y, a, uv })
    return m.material
  }
  const road = strip('road', 0, 14.8, 0.018, 0x525462, 0.56, 0.11)
  for (let x of [-7, -3.5, -0.06, 0.06, 3.5, 7])
    if (Math.abs(x) !== 3.5) strip('road', x, 0.107, 0.034, Math.abs(x) < 1 ? 0xffc556 : 0xeeefec)
  model('dash', 240, (b) => {
    for (let x of [-3.5, 3.5]) b(x, 0.035, 0, 0.109, 0.013, 3.3, 0xf3f1e7)
  })
  for (let x of [0, 4.6]) {
    strip('train', x, 4.4, 0.015, 0x6c6863)
    for (let i of [-1, 1]) {
      strip('train', x + i * 0.72, 0.115, 0.21, 0xb4ac99, 0.25, 0.68)
      strip('train', x + i * 0.72, 0.18, 0.16, 0x544b44)
    }
    strip('train', x, 0.024, 6.31, 0x303338)
  }
  strip('plane', 0, 38, 0.022, 0x636573)
  road.map = maps.road
  road.color.set(0xb9c7db)
  let scenery
  const asphalt = road.color.clone()
  // Long reflected streaks break up on the wet pavement beneath passing lights.
  const sheen = new T.Mesh(
    new T.PlaneGeometry(14.65, 125).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { wet: { value: 0 }, time: { value: 0 }, noise: { value: map }, neon: { value: 0 } },
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;uniform float wet,time,neon;uniform sampler2D noise;
 void main(){vec2 p=vec2(v.x,v.y-time/125.);float d=abs(fract(p.y*5.)-.5);float g=texture2D(noise,p*vec2(2.,8.)).r;
 vec3 k=mix(vec3(.85,.45,.12),mix(vec3(.97,.072,.4),vec3(.03,.48,.99),smoothstep(.1,.8,fract(p.y*2.5))),neon);
 float a=wet*(.08+.5*exp(-28.*d)*pow(abs(v.x-.5)*2.,1.25))*g*g;
 gl_FragColor=vec4(k,a);
 #include <colorspace_fragment>
 }`,
    }),
  )
  sheen.position.y = 0.045
  root.add(sheen)
  let d = 0,
    closeOnly = false
  function put(id, x, z, rot = 0, size = 1, y = 0) {
    if (closeOnly && Math.abs(z) > 55) return
    const set = batches[id]
    if (!set || set[0].count >= set[0].instanceMatrix.count) return
    dummy.position.set(bend(d, z) + x, y, z)
    dummy.scale.setScalar(size)
    dummy.rotation.y = Math.atan(bend(d, z + 0.5) - bend(d, z - 0.5)) + rot
    dummy.updateMatrix()
    for (let m of set) m.setMatrixAt(m.count++, dummy.matrix)
  }
  const street = new T.PointLight(0xffc789, 0, 13, 1.65)
  scene.add(street)
  // A fixed bubble follows the passenger. Distance is kept in metres along
  // each travel direction to permit queueing and continuous acceleration.
  const cars = [[], [], []]
  let serial = 0,
    lastRoad = -1,
    resetKey = 0
  function traffic(s, dt, city) {
    if (Math.abs(lastRoad - d) > 250 || s.routeKey !== resetKey || !s.traffic) {
      for (let row of cars) row.length = 0
      resetKey = s.routeKey
    }
    lastRoad = d
    if (!s.traffic) return
    const span = s.quality === 0 ? 245 : 405
    for (let lane = 0; lane < 3; lane++) {
      const row = cars[lane],
        sign = lane === 2 ? 1 : -1,
        x = lane === 2 ? 5.25 : lane === 1 ? -1.75 : -5.25
      const center = sign * d,
        spacing = (city ? 31 : 49) / Math.max(0.1, s.traffic)
      const cruise = (city ? 12 : lane === 1 ? 26 : 20) * (1 - 0.21 * s.rain - 0.25 * s.snow)
      function seed(pos) {
        let n = serial++,
          truck = n % 9 === 3,
          id = truck ? 'bus0' : 'car' + mod(n * 7 + lane, 5)
        return {
          p: pos,
          v: cruise * (0.77 + 0.19 * Math.sin(n * 273)),
          vmax: 0.99 + 0.18 * Math.sin(n * 67.59),
          id,
          len: truck ? 11 : id === 'car4' ? 5.6 : 4.5,
          drift: n * 772,
        }
      }
      if (!row.length) {
        for (
          let pos = center - span + mod(221 + lane * 57, spacing);
          pos < center + span;
          pos += spacing * (1 + Math.sin(pos) * 0.28)
        )
          row.push(seed(pos))
        if (!row.length) row.push(seed(center + 57))
      }
      while (row.length > 1 && row[0].p < center - span - 28) row.shift()
      while (row.length > 1 && row.at(-1).p > center + span + 28) row.pop()
      if (row[0].p > center - span + spacing)
        row.unshift(seed(row[0].p - spacing * (1 + 0.2 * Math.sin(serial))))
      if (row.at(-1).p < center + span - spacing)
        row.push(seed(row.at(-1).p + spacing * (1 + 0.2 * Math.sin(serial))))
      for (let i = row.length - 1; i >= 0; i--) {
        const car = row[i],
          next = row[i + 1]
        let target = cruise * car.vmax,
          stop = Infinity
        if (city) {
          const line = sign * 102 + Math.ceil((car.p - sign * 102) / 252) * 252
          const gap = line - car.p - car.len * 0.5 - 2.9
          if (light(s, sign * line) && gap > -0.1) stop = gap
        }
        if (next) {
          const gap = next.p - car.p - 0.5 * (next.len + car.len) - 2.45
          stop = Math.min(stop, gap)
          target = Math.min(target, Math.max(0, next.v + 0.57 * (gap - car.v * 1.35)))
        }
        if (lane === 2 && s.steer > 1.18 && car.p < d - 4.5) stop = Math.min(stop, d - car.p - 7)
        const go = Math.min(target, Math.sqrt(6.3 * Math.max(0, stop)))
        const braking = go < car.v - 0.55 || stop < 1
        car.v = Math.max(0, car.v + clamp(go - car.v, -dt * 4.2, dt * 2.15))
        car.p += Math.max(0, Math.min(stop, car.v * dt))
        const z = d - sign * car.p,
          rot = sign < 0 ? Math.PI : 0
        if (Math.abs(z) > span + 32) continue
        put(car.id, x, z, rot)
        if (Math.abs(z) < 95) {
          if (braking) put('brakes', x, z + sign * car.len * 0.505, rot)
          if (s.rain > 0.14 && car.v > 3)
            put('spray', x, z + sign * (car.len * 0.5 + 0.1), rot, clamp(car.v / 16) * s.rain)
          if (s.wet > 0.06) put('streak', x, z + sign * (car.len * 0.5 + 0.36), rot, s.wet)
          if (Math.abs(z) < 23 && s.passing < 1 - Math.abs(z) / 23) {
            s.passing = 1 - Math.abs(z) / 23
            s.passAngle = z * 0.07
          }
        }
        s.activeTraffic++
      }
    }
  }
  function update(s, cab, dt) {
    d = s.distance
    const plane = s.kind === 'plane',
      train = s.kind === 'train',
      roadMode = !plane && !train,
      kind = plane ? 'plane' : train ? 'train' : 'road',
      city = isCity(s)
    s.tunnel = tunnelAt(s) ? smooth((mod(d, 2700) - 1300) / 11) * smooth((1540 - mod(d, 2700)) / 11) : 0
    root.visible = s.altitude < 2200
    street.intensity = 0
    s.passing = 0
    s.activeTraffic = 0
    if (!root.visible) return
    scenery ??= roadside(root, bend)
    scenery(s, city)
    for (let set of Object.values(batches)) for (let m of set) m.count = 0
    const sideView = ['seat', 'window'].includes(s.camera) && Math.abs(Math.sin(s.yaw)) < 0.27
    closeOnly = sideView && innerWidth / innerHeight < 2.2 && s.zoom < 76
    const windowSpan = closeOnly ? 24 : 200
    for (const { m, type, x, w, y, a, uv } of ribbons) {
      m.visible = type === kind
      if (!m.visible) continue
      m.geometry.setDrawRange((200 - windowSpan) * 6, windowSpan * 12)
      for (let i = 200 - windowSpan; i <= 200 + windowSpan; i++) {
        const z = (i - 200) * 3,
          xx = bend(d, z) + x,
          v = (z - mod(d, 16)) / 4
        a.setXYZ(2 * i, xx - w / 2, y, z)
        a.setXYZ(2 * i + 1, xx + w / 2, y, z)
        uv.setXY(2 * i, 0, v)
        uv.setXY(2 * i + 1, w / 4, v)
      }
      a.needsUpdate = uv.needsUpdate = true
    }
    road.color.copy(asphalt).multiplyScalar(1 - s.wet * 0.38)
    road.roughness = 0.93 - 0.72 * s.wet
    sheen.visible = roadMode
    sheen.material.uniforms.time.value = mod(d, 250)
    sheen.material.uniforms.neon.value = s.region === 11 ? 1 : 0
    sheen.material.uniforms.wet.value = s.wet
    const repeat = (gap, extent, cb) => {
      for (let z = mod(d, gap) - extent; z <= extent; z += gap) cb(z)
    }
    if (tunnelAt(s))
      for (let i = 0; i < 40; i++) {
        let z = mod(d, 2700) - 1300 - 6.12 * i
        if (Math.abs(z) < 555) put('tunnel', 0, z)
      }
    savedRegion = s.region
    board.visible = false
    let stopPos = mod(d - station(s) + gap(s) / 2, gap(s)) - gap(s) / 2
    const approach = tunnelAt(s) && mod(d - stopPos, 2700) > 1240 && mod(d - stopPos, 2700) < 1580
    if (!train && s.kind === 'bus' && Math.abs(stopPos) < 320 && !approach) {
      put('busStop', 0, stopPos)
      placeBoard(7.94, 2.31, stopPos)
      for (let j = 0; j < 4 * s.passengers; j++)
        put('walker', 7.83, stopPos + 2.74 - j * 1.61, 1.57, 0.96, 0.235)
    }
    if (!plane && [1, 3, 4, 8, 14, 16, 17, 18].includes(s.region)) {
      const startPoint = mod(d + 430, 2700) - 1090
      if (startPoint < 540 && startPoint > -370) {
        for (let j = 0; j <= 18; j++) {
          let z = startPoint - j * 8.08
          put('truss', 0, z)
          if (j < 18) put('brace' + (j % 2 ? 1 : -1), 0, z - 4.04)
        }
      }
    }
    if (train) {
      repeat(0.67, sideView ? 28.14 : 112.56, (z) => {
        put('tie', 0, z)
        put('tie', 4.6, z)
      })
      repeat(s.model === 1 || s.model === 5 ? 37 : 74, 518, (z) => put('wire', 0, z + 18))
      repeat(196, 392, (z) => put('railSignal', 0, z - 71))
      const pos = mod(d - station(s) + gap(s) / 2, gap(s)) - gap(s) / 2
      if (Math.abs(pos) < 500 && !(tunnelAt(s) && mod(d - pos, 2700) > 1240 && mod(d - pos, 2700) < 1580)) {
        placeBoard(7.51, 3.26, pos + 0.24)
        for (let j = -13; j <= 13; j++) put('station', 0, pos + 5 * j)
        for (let j = 0; j < 24 * s.passengers; j++)
          put(
            'walker',
            6.94,
            pos + Math.sin(j * 32) * 54,
            Math.sin(j) * 1.5,
            0.9 + 0.08 * Math.cos(j * 4),
            0.91,
          )
      }
      let pass = mod(d + s.t * 27 + 1040, 2280) - 1180
      if (s.traffic > 0 && Math.abs(pass) < 570) {
        for (let i = 0; i < 7; i++) put('bus1', 4.6, pass - 17.2 * i, Math.PI, 1, 0.19)
        s.passing = clamp(1 - Math.max(0, Math.abs(pass - 52) - 50) / 85)
        s.activeTraffic = 1
      }
      const l = cab.length * 0.5 + 8.69
      for (let i = 0; i < 3; i++) {
        put('bus1', 0, -l - i * 17.24, 0, 1, 0.19)
        put('bus1', 0, l + i * 17.24, 0, 1, 0.19)
      }
    } else if (plane) {
      repeat(18, 522, (z) => put('runway', 0, z))
      if (s.flightClock < 46 || s.flightClock > 385)
        for (let i = -6; i <= 6; i++) put('terminal', 0, i * 9 + mod(d, 9))
    } else {
      repeat(9, 513, (z) => put('dash', 0, z))
      if (!city)
        repeat(7.5, 435, (z) => {
          put('guard', 7.69, z)
          put('guard', -7.69, z)
        })
      repeat(city ? 25 : 75, 450, (z) => {
        put('lights', 7.86, z)
        put('lights', -7.86, z, Math.PI)
      })
      let zlamp = mod(d + (city ? 12.5 : 37.5), city ? 25 : 75) - (city ? 12.5 : 37.5)
      street.position.set(6.44, 5.9, zlamp)
      street.intensity = clamp(1 - Math.abs(zlamp) / 12) * (1 - s.day) * 31
      if (city) {
        for (let i = -1; i <= 1; i++) {
          let z = mod(d - 102 + 126, 252) - 126 + i * 252,
            red = light(s, d - z)
          put('cross' + +red, 0, z)
          for (let j = 0; j < 5 * s.passengers; j++)
            put(
              'walker',
              red ? lerp(-7.9, 7.9, mod(s.t + Math.round((d - z - 102) / 252) * 11, 31) / 9) : 8.12,
              z + j * 0.48,
              Math.PI * 0.5,
            )
        }
      }
      traffic(s, dt, city)
    }
    for (let set of Object.values(batches))
      for (let m of set) {
        m.visible = m.count > 0
        if (m.count) m.instanceMatrix.needsUpdate = true
      }
  }
  return { update }
}
