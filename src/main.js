import { ready } from './detail.js'
import * as T from 'three'
import { createWorld, bend } from './world.js'
import { createCabin } from './cabin.js'
import { createGlass } from './glass.js'
import { createAudio } from './audio.js'
import { transit, drive } from './transit.js'
import { sky } from './sky.js'
import { interfaceUI } from './ui.js'
import {
  initial,
  vehicles,
  regions,
  journeys,
  cameras,
  weather,
  weatherKeys,
  flightAt,
  phase,
  clamp,
  lerp,
  mod,
  smooth,
  speeds,
} from './catalog.js'
const $ = (x) => document.getElementById(x),
  pi = Math.PI
const canvas = $('view'),
  s = structuredClone(initial),
  keys = new Set(),
  lib = { saves: [], climates: [], views: [], bindings: {}, favorites: [], last: null }
let db,
  ui,
  rec,
  recording = [],
  sleepStart = 0,
  sleepEnd = 0,
  fade = 1,
  dim = 1,
  lock = null
let toastTimer
function note(message) {
  $('toast').textContent = message
  $('toast').classList.add('on')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => $('toast').classList.remove('on'), 2600)
}
const snap = () => Object.fromEntries(Object.keys(initial).map((k) => [k, structuredClone(s[k])]))
async function openDB() {
  db = await new Promise((resolve, reject) => {
    const req = indexedDB.open('WindowSeat', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('trips')
    req.onsuccess = () => resolve(req.result)
    req.onerror = reject
  })
  const data = await read('data')
  if (data) Object.assign(lib, data)
  if (lib.last)
    for (let k of [
      'quality',
      'adaptive',
      'master',
      'mute',
      'motionSound',
      'ambient',
      'windSound',
      'rainSound',
      'thunder',
      'crack',
      'roll',
      'bass',
      'echo',
      'music',
      'reduced',
      'lightning',
      'sensitivity',
      'odometer',
      'rideTime',
    ])
      s[k] = lib.last[k] ?? s[k]
}
function read(key) {
  return new Promise((resolve, reject) => {
    let q = db.transaction('trips').objectStore('trips').get(key)
    q.onsuccess = () => resolve(q.result)
    q.onerror = reject
  })
}
function write(key, data) {
  if (!db) {
    note('Storage unavailable in this browser')
    return
  }
  const tx = db.transaction('trips', 'readwrite')
  tx.objectStore('trips').put(data, key)
  tx.onabort = () => note('Could not save. Check browser storage.')
  return tx
}
function save() {
  if (!db) return
  lib.last = snap()
  write('data', lib)
}
let renderer
try {
  renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
    alpha: false,
  })
} catch (e) {
  $('error').hidden = false
  throw e
}
renderer.info.autoReset = false
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(64, 1, 0.045, 65000),
  group = new T.Group()
scene.add(group)
const audio = createAudio(s),
  skybox = sky(scene, s, audio),
  track = transit(scene),
  world = createWorld(scene, s),
  glass = createGlass(renderer)
let cab,
  serial = 0,
  adapt = 1,
  stats = { fps: 0 },
  lastFrame = 0,
  frameCount = 0,
  measure = 0,
  qualitySince = 0,
  lost = false
function resize() {
  let q = [0.72, 0.94, 1.28, 1.7][s.quality] * adapt
  q = Math.min(q, Math.sqrt([820000, 1550000, 2500000, 4200000][s.quality] / (innerWidth * innerHeight)))
  renderer.setSize(Math.max(2, Math.round(innerWidth * q)), Math.max(2, Math.round(innerHeight * q)), false)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
function quality() {
  adapt = 1
  qualitySince = performance.now()
  resize()
}
window.addEventListener('resize', resize)
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  lost = true
  save()
  note('Graphics paused. Restoring the view…')
})
canvas.addEventListener('webglcontextrestored', () => {
  try {
    sessionStorage.setItem('restoreSeat', '1')
  } catch {}
  location.reload()
})
function curtain() {
  $('transition').animate([{ opacity: 0.59 }, { opacity: 0 }], { duration: 620, easing: 'ease-out' })
}
const free = new T.Vector3(),
  forward = new T.Vector3(),
  dest = new T.Vector3(),
  eye = new T.Vector3()
function setView(c, instant = false) {
  if (!instant) curtain()
  s.camera = c
  s.lean = 0
  s.zoom = s.kind === 'plane' ? 58 : 64
  s.pitch = s.kind === 'plane' ? -0.066 : -0.057
  s.yaw =
    s.seat === 'left'
      ? pi - 0.11
      : s.seat === 'front'
        ? pi / 2
        : s.seat === 'rear'
          ? -pi / 2
          : s.kind === 'plane'
            ? 0.065
            : 0.1
  if (c === 'window') {
    s.yaw = s.seat === 'left' ? pi : s.seat === 'front' ? pi / 2 : s.seat === 'rear' ? -pi / 2 : 0
    s.lean = 1
    s.zoom = s.kind === 'plane' ? 31 : 49
  }
  if (c === 'free') {
    free.set(8, 5, 8)
    s.yaw = 2.41
    s.pitch = -0.26
  }
  if (c === 'orbit') s.yaw = s.t * 0.11
  if (c === 'side') s.yaw = 0
}
function seat(name) {
  s.seat = name
  s.recline = name === 'bed' ? 0.8 : 0
  setView('seat')
  ui?.refresh()
}
function rebuild() {
  s.floor = { train: 1.16, bus: 0.82, car: 0.36, plane: 2.6 }[s.kind]
  cab?.dispose()
  group.clear()
  cab = createCabin(group, s)
  glass.setCabin(group, cab)
  s.routeKey = ++serial
}
function vehicle(kind, model = 0, flight = 'Endless') {
  s.kind = kind
  s.model = model
  s.seat = 'right'
  s.manual = false
  s.steer = 0
  s.open = false
  s.shade = s.curtain = s.recline = s.tunnel = 0
  s.tray = true
  s.lastStop = null
  s.dwellRemaining = 0
  s.speed = speeds[kind][model] / 3.6
  s.altitude = 0
  s.angle = 0
  if (kind !== 'plane') {
    s.rain = s.rainfall
    s.snow = s.snowfall
  }
  s.flight = flight
  s.flightClock = flightAt[flight]
  if (kind === 'plane') {
    phase(s, 0)
    if (s.altitude > s.cloudBase + 1000) s.rain = s.snow = 0
  }
  s.stops = (kind === 'train' && model === 5) || (kind === 'bus' && model === 1) ? 'Frequent' : 'Occasional'
  rebuild()
  setView('seat')
  ui?.refresh()
}
function climate(k, instant = false) {
  s.weather = k
  weatherKeys.forEach((key, i) => (s[key] = weather[k][i]))
  if (instant) {
    s.rain = s.rainfall
    s.snow = s.snowfall
    s.clouds = s.cloudCover
    s.wind = s.windSpeed
    s.fog = s.fogLevel
    s.wet = s.rainfall > 0 ? 0.82 : 0
  }
}
function route(arr, reset = true) {
  if (fade === 0) timer(0)
  s.route = arr.slice()
  s.routeIdx = s.routeClock = s.elapsed = s.mix = 0
  s.region = arr[0]
  s.nextRegion = arr[1] ?? arr[0]
  s.lastStop = null
  s.dwellRemaining = 0
  s.routeKey = ++serial
  if (reset) {
    s.distance = 0
    curtain()
  }
}
function journey(i) {
  let [label, k, m, seq, w, h, season = 'summer', flight = 'Endless'] = journeys[i]
  if (i === 24) {
    k = Object.keys(vehicles)[Math.floor(Math.random() * 4)]
    m = Math.floor(Math.random() * vehicles[k].length)
    seq = regions.map((_, n) => n).sort(() => Math.random() - 0.5)
    w = Math.floor(Math.random() * 21)
    h = Math.random() * 24
    s.seed = Math.floor(Math.random() * 999999)
  }
  s.paused = false
  s.low = false
  s.hour = h
  s.season = season
  s.clock = 'Travel'
  s.duration = 0
  s.rate = s.boost = 1
  s.light = h < 6 || h > 18 ? 0.61 : 0.88
  climate(Object.keys(weather)[w], true)
  route(seq)
  vehicle(k, m, flight)
  ui?.close()
  note(label)
}
function restore(data) {
  if (!data) return
  timer(0)
  let { odometer, rideTime } = s
  Object.assign(s, structuredClone(data), {
    odometer,
    rideTime,
    paused: false,
    flash: 0,
    sleep: 0,
    wake: false,
    manual: false,
    dwellRemaining: 0,
    lastStop: null,
  })
  if (s.camera === 'free') free.set(8, 5, 8)
  if (lock) wake()
  quality()
  rebuild()
  curtain()
  ui?.refresh()
}
function setRegion(i) {
  route([i, ...s.route.filter((x) => x !== i)], false)
  curtain()
}
function cameraStep(dt) {
  let c = s.camera,
    seatView = c === 'seat' || c === 'window',
    fly = s.kind === 'plane',
    road = s.kind === 'bus' || s.kind === 'car',
    train = s.kind === 'train',
    d = s.distance
  const mag =
    (s.stabilize ? 0 : s.vibration) *
    (s.relax ? 0.33 : 1) *
    clamp(Math.abs(s.speed) / 14) *
    (s.seat === 'rear' ? 1.22 : 0.97)
  const sway = mag * (Math.sin(d * 0.085) * 0.009 + Math.sin(d * 0.19) * 0.005),
    bob = mag * (Math.sin(d * 0.31) * 0.005 + Math.sin(d * 1.11) * 0.0025)
  const air = fly ? Math.min(1, s.altitude / 70) : 0,
    bank = fly
      ? air *
        (Math.sin(s.t * 0.16) * 0.043 +
          mag * s.turbulence * Math.sin(s.t * 2.1) * (s.phase === 'Turbulence' ? 0.11 : 0.014))
      : Math.sin(d / 191) * mag * (road ? 0.019 : 0.012)
  group.position.set((road ? 1.75 + s.steer : 0) + sway, s.floor + s.altitude + bob, 0)
  group.rotation.set(fly ? s.angle || 0 : bob * 0.32, 0, bank + sway * 0.35, 'YXZ')
  group.updateMatrixWorld(true)
  let pitch = s.pitch + s.recline * 0.22,
    ya = s.yaw
  camera.near = seatView ? 0.041 : 0.22
  camera.fov = s.zoom
  if (seatView) {
    eye.copy(cab.eye)
    let shift = Math.max(0, cab.width / 2 - Math.abs(eye.x)) * s.lean * 0.52
    if (s.seat === 'front' || s.seat === 'rear')
      eye.z += Math.sign(eye.z) * s.lean * (cab.length * 0.5 - Math.abs(eye.z)) * 0.5
    else eye.x += shift * (s.seat === 'left' ? -1 : 1)
    eye.y += bob
    eye.z += sway * 0.95
    camera.position.copy(eye).applyMatrix4(group.matrixWorld)
    camera.quaternion
      .copy(group.quaternion)
      .multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch, ya - pi / 2, 0, 'YXZ')))
  } else if (c === 'free') {
    camera.rotation.set(pitch, ya - pi / 2, 0, 'YXZ')
    let scale = dt * (keys.has('shift') ? 22 : 5)
    let step = +keys.has('w') - keys.has('s'),
      right = +keys.has('d') - keys.has('a')
    free.addScaledVector(camera.getWorldDirection(forward), step * scale)
    free.x += Math.sin(ya) * scale * right
    free.z += Math.cos(ya) * scale * right
    free.y += scale * (+keys.has('q') - keys.has('z'))
    camera.position.copy(group.position).add(free)
  } else {
    const h = cab.height,
      L = cab.length / 2,
      plane = fly ? 1 : 0,
      b = group.position
    const aim = h * 0.42
    dest.set(0, aim, 0)
    if (c === 'roof' || (c === 'wing' && !fly)) {
      eye.set(0, h + 0.62, c === 'roof' ? -0.1 : -L - (train ? 51 : 0))
      dest.set(bend(d, -98), 0.2, -98)
      eye.x = bend(d, eye.z)
    } else if (c === 'wheel') {
      eye.set(cab.width * 0.5 + 0.62, -s.floor + 0.47, L + 1.8)
      dest.set(cab.width * 0.39, -s.floor + 0.3, -1)
    } else if (c === 'wing') {
      eye.set(cab.width * 0.5 + 0.73, 1.32, -1)
      dest.set(12, 0.32, 2)
    } else if (c === 'drone') {
      eye.set(24, 25, 31 + L)
      dest.set(0, 1, -L)
    } else if (c === 'front' || c === 'chase') {
      let sign = c === 'front' ? -1 : 1,
        off = sign * (L + 9 + plane * 13 + (train ? 52 : 0))
      eye.set(bend(d, off) + 4.4, h + 3 + plane * 3, off)
      dest.set(0, aim, sign * L)
    } else if (c === 'roadside') eye.set(8.7, 2.1, mod(d, 156) - 86)
    else {
      let a = c === 'side' ? s.yaw : s.t * 0.11,
        r = Math.max(7, L * 1.58) + plane * 17
      eye.set(Math.cos(a) * r, aim + Math.max(1.25, r * (0.13 - s.pitch)), Math.sin(a) * r)
    }
    camera.position.copy(eye).add(b)
    camera.lookAt(dest.add(b))
  }
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld(true)
}
function step(dt) {
  s.t += dt
  s.elapsed += dt
  s.rideTime += dt
  if (s.kind === 'plane') phase(s, dt * s.rate)
  else drive(s, dt, keys)
  const travel = s.speed * dt * (s.kind === 'plane' ? s.rate : 1)
  s.distance += travel
  s.odometer += Math.abs(travel)
  if (s.clock === 'Local') {
    let now = new Date()
    s.hour = now.getHours() + now.getMinutes() / 60
  }
  if (s.clock === 'Travel') s.hour = mod(s.hour + (dt * s.timeRate) / 3600, 24)
  if (s.duration && s.elapsed >= s.duration * 60) {
    s.paused = true
    s.elapsed = s.duration * 60
    note('Journey complete · Space to continue')
    s.duration = 0
    s.routeClock = 0
    ui?.refresh()
    return
  }
  let span = s.duration ? (s.duration * 60) / s.route.length : s.span
  s.routeClock += dt
  if (s.routeClock >= span) {
    s.routeClock %= span
    s.routeIdx = (s.routeIdx + 1) % s.route.length
    if (s.routeIdx === 0 && s.mode === 'Endless' && s.route.length > 1 && !s.duration) {
      const r = (Math.imul(Math.floor(s.t) + s.seed, 1664525) >>> 0) % regions.length
      s.route = [s.route[0], ...s.route.slice(1, 11).reverse(), r]
    }
    s.region = s.route[s.routeIdx]
    s.nextRegion = s.route[(s.routeIdx + 1) % s.route.length]
    ui?.routeUpdate()
  }
  s.mix = s.duration && s.routeIdx === s.route.length - 1 ? 0 : smooth((s.routeClock / span - 0.61) / 0.39)
}
function timer(min) {
  sleepStart = performance.now()
  s.sleep = min
  sleepEnd = min ? sleepStart + 60000 * min : 0
  fade = dim = 1
}
function playPause() {
  s.paused = !s.paused
  if (!s.paused && fade < 0.05) timer(0)
  ui?.refresh()
}
async function wake() {
  try {
    await lock?.release()
    lock = null
    if (s.wake && document.visibilityState === 'visible') lock = await navigator.wakeLock.request('screen')
  } catch {
    s.wake = false
    note('Screen wake lock unavailable')
  }
}
function download(blob, name) {
  const u = URL.createObjectURL(blob),
    a = document.createElement('a')
  a.href = u
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(u), 30000)
}
function record() {
  if (rec?.state === 'recording') {
    rec.stop()
    return
  }
  try {
    audio.enable()
    const stream = canvas.captureStream(30)
    if (audio.recordTrack) stream.addTrack(audio.recordTrack.clone())
    recording = []
    rec = new MediaRecorder(stream)
    rec.ondataavailable = (e) => {
      if (e.data.size) recording.push(e.data)
    }
    rec.onstop = () => {
      download(new Blob(recording, { type: rec.mimeType }), 'Window-Seat.webm')
      stream.getTracks().forEach((t) => t.stop())
      recording = []
      ui.refresh()
    }
    rec.start(1000)
    ui.refresh()
    note('Recording view · 3 minute limit')
    setTimeout(
      ((r) => () => {
        if (r.state === 'recording') r.stop()
      })(rec),
      180000,
    )
  } catch {
    note('Recording unavailable in this browser')
  }
}
let capture = false
const wakeAudio = () => audio.enable()
for (const evt of ['pointerdown', 'keydown']) window.addEventListener(evt, wakeAudio, { capture: true })
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save()
  else {
    lastFrame = 0
    if (s.wake) wake()
  }
})
addEventListener('pagehide', save)
addEventListener('blur', () => keys.clear())
function render(dt = 0) {
  track.update(s, cab, dt)
  cab.update(s, dt)
  cameraStep(dt)
  skybox.update(s, dt, camera)
  world.update(s, 0)
  renderer.info.reset()
  glass.render(scene, camera, s, dt)
}
let refresh = 0
function tick(now) {
  requestAnimationFrame(tick)
  if (lost || document.hidden) return
  if ((s.low || fade === 0) && now - lastFrame < 98) return
  const dt = lastFrame ? Math.min((now - lastFrame) * 0.001, 0.15) : 0.016
  lastFrame = now
  if (sleepEnd) {
    fade = clamp((sleepEnd - now) / 30000)
    if (!fade) {
      s.paused = true
      sleepEnd = 0
      s.sleep = 0
    }
  }
  const delta = s.paused ? 0 : dt * s.boost
  if (delta > 0) {
    const steps = Math.ceil(delta / 0.15)
    for (let k = 0; k < steps && !s.paused; k++) step(delta / steps)
  }
  if (s.gamepad) ui.pad(dt)
  let only = s.low || fade === 0
  if (s.low && !capture && fade > 0) {
    track.update(s, cab, delta)
    skybox.update(s, delta, camera)
  }
  audio.update(dt, fade)
  if (!only || capture) {
    track.update(s, cab, delta)
    cab.update(s, delta)
    cameraStep(dt)
    skybox.update(s, delta, camera)
    world.update(s, delta)
    renderer.info.reset()
    glass.render(scene, camera, s, delta)
    if (capture) {
      canvas.toBlob((blob) => {
        if (blob) download(blob, 'Window-Seat-' + Date.now() + '.png')
      })
      capture = false
    }
    frameCount++
  }
  canvas.style.opacity = only ? 0 : fade * (s.relax && s.autoDim ? 0.52 : 1)
  if (!refresh || now - refresh > 225) {
    refresh = now
    ui.update(stats, audio.active)
  }
  if (now - measure > 1600) {
    stats.fps = (1000 * frameCount) / (now - measure)
    measure = now
    frameCount = 0
    const r = renderer.info
    Object.assign(stats, {
      draws: r.render.calls,
      tris: r.render.triangles,
      textures: r.memory.textures,
      geometries: r.memory.geometries,
    })
    if (s.adaptive && now - qualitySince > 4300 && !only && !s.paused) {
      let q = clamp(adapt + (stats.fps < 26 ? -0.105 : stats.fps > 49 ? 0.06 : 0), 0.61, 1)
      if (q !== adapt) {
        adapt = q
        qualitySince = now
        resize()
      }
    }
  }
}
async function boot() {
  await ready
  try {
    await openDB()
  } catch {
    note('Private session · journey saving unavailable')
  }
  let recovery = false
  try {
    recovery = !!sessionStorage.getItem('restoreSeat')
    sessionStorage.removeItem('restoreSeat')
  } catch {}
  if (recovery && lib.last) restore(lib.last)
  else {
    quality()
    rebuild()
  }
  ui = interfaceUI({
    s,
    lib,
    canvas,
    keys,
    note,
    save,
    write,
    read,
    snap,
    restore,
    climate,
    setRegion,
    journey,
    seat,
    vehicle,
    route,
    setView,
    quality,
    playPause,
    record,
    timer,
    wake,
    recording: () => rec?.state === 'recording',
    capture: () => (capture = true),
    strike: () => skybox.strike(true),
    thunder: () => audio.thunder(),
    wipe: glass.wipe,
    fade: () => fade,
    getFree: () => free.toArray(),
    setFree: (a) => free.fromArray(a),
    audio,
  })
  if (new URLSearchParams(location.search).has('inspect'))
    window.sim = {
      s,
      lib,
      step,
      render,
      stats,
      vehicle,
      journey,
      route,
      climate,
      setView,
      seat,
      save,
      restore,
      skybox,
      camera,
      renderer,
      ui,
      glass,
      audio,
      get cab() {
        return cab
      },
    }
  setInterval(save, 20000)
  requestAnimationFrame(tick)
}
boot().catch((e) => {
  console.error(e)
  $('error').hidden = false
  $('error').textContent = e.message
})
