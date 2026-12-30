import { clamp, mod } from './catalog.js'
export function createAudio(s) {
  let ac,
    monitor,
    out,
    weather,
    amb,
    vehicle,
    storm,
    noise,
    voices = [],
    tick = 0,
    prev = 0,
    joint = 0,
    wiper = -1,
    lastPhase = '',
    lastPass = 0,
    thunderTime = -1,
    chime = 0
  const volume = (p, val, fade = 0.09) => p.setTargetAtTime(Math.max(0, val), ac.currentTime, fade)
  function channel(dest) {
    const g = ac.createGain()
    g.gain.value = 0
    g.connect(dest)
    return g
  }
  function source(freq, Q, kind, pan, bus) {
    const src = kind ? ac.createOscillator() : ac.createBufferSource()
    if (kind) {
      src.type = kind
      src.frequency.value = freq
    } else {
      src.buffer = noise
      src.loop = true
    }
    const filter = ac.createBiquadFilter()
    filter.type = kind ? 'lowpass' : 'bandpass'
    filter.frequency.value = kind ? 750 : freq
    filter.Q.value = Q
    const stereo = ac.createStereoPanner()
    stereo.pan.value = pan
    const g = channel(bus)
    src.connect(filter).connect(stereo).connect(g)
    return { src, filter, stereo, g }
  }
  function burst(bus, when, len, freq, gain, pan = 0, q = 1, wave = '', attack = 0.012) {
    if (!ac || !gain) return
    const v = source(freq, q, wave, pan, bus),
      p = v.g.gain
    p.setValueAtTime(0, when)
    p.linearRampToValueAtTime(gain, when + attack)
    p.exponentialRampToValueAtTime(0.00001, when + attack + len)
    v.src.start(when, wave ? 0 : Math.random() * 3)
    v.src.stop(when + len + attack + 0.1)
    v.src.onended = () => {
      v.src.disconnect()
      v.g.disconnect()
    }
  }
  function enable() {
    if (!window.AudioContext) return
    if (ac) {
      if (ac.state === 'suspended') ac.resume()
      return
    }
    ac = new AudioContext()
    noise = ac.createBuffer(2, ac.sampleRate * 5, ac.sampleRate)
    for (let i = 0; i < 2; i++) {
      const x = noise.getChannelData(i)
      for (let j = 0; j < x.length; j++) x[j] = Math.random() * 2 - 1
    }
    const limit = ac.createDynamicsCompressor()
    limit.threshold.value = -16
    limit.knee.value = 14
    limit.ratio.value = 6
    limit.connect(ac.destination)
    monitor = ac.createMediaStreamDestination()
    limit.connect(monitor)
    out = channel(limit)
    weather = channel(out)
    amb = channel(out)
    vehicle = channel(out)
    storm = channel(out)
    for (const [bus, freq, q, pan, w] of [
      [vehicle, 45, 0.3, 0, 'sine'],
      [vehicle, 93, 0.5, -0.13, 'triangle'],
      [vehicle, 178, 0.51, 0],
      [vehicle, 960, 2, 0.18],
      [weather, 2850, 0.52, 0.65],
      [weather, 720, 0.8, -0.35],
      [amb, 255, 0.65, 0.4],
      [amb, 712, 0.48, 0],
      [vehicle, 70, 1, 0.1],
      [amb, 160, 0.52, 0],
    ]) {
      const v = source(freq, q, w, pan, bus)
      v.src.start(0, w ? 0 : Math.random() * 4)
      voices.push(v)
    }
    ac.resume()
  }
  function thunder(distance = 480, delay = 0, pan = 0) {
    if (!ac || ac.currentTime - thunderTime < 0.6) return
    thunderTime = ac.currentTime
    const tm = thunderTime + delay,
      level = 1 / (1 + distance * 0.00069),
      dur = s.rumble
    burst(storm, tm, 0.34, 1600 * level + 90, s.crack * 0.86 * level, pan, 0.45)
    burst(storm, tm + 0.032, 1.9, 342 * level + 78, s.crack * 2 * level, pan, 0.58)
    burst(storm, tm + 0.12, 3.3, 66, 4.2 * s.bass * level, pan * 0.5, 0.7)
    for (let i = 0; i < 24; i++) {
      let f = i / 24,
        jitter = Math.random() * 0.12,
        st = tm + (0.03 + f * 0.75 + jitter) * dur
      burst(
        storm,
        st,
        dur * (0.18 + Math.random() * 0.21),
        36 + Math.random() * 86,
        level * (1 - f) * s.roll * (1.05 + Math.random()) * (i % 3 === 0 ? s.echo * 2 : 1),
        Math.sin(i * 17) * 0.75,
        0.4 + Math.random(),
        '',
        0.14 + Math.random() * 0.56,
      )
    }
    s.thunderDelay = delay
  }
  function update(dt, fade = 1) {
    if (!ac) return
    const t = ac.currentTime,
      train = s.kind === 'train',
      plane = s.kind === 'plane',
      bus = s.kind === 'bus',
      ev = s.kind === 'car' && s.model === 3
    let sp = Math.abs(s.speed),
      move = clamp(sp / 23),
      ins = s.open || !['seat', 'window'].includes(s.camera) ? 1 : 1 - 0.62 * s.insulation,
      adj = s.seat === 'rear' ? 1.17 : s.seat === 'front' ? 0.9 : 1
    volume(out.gain, s.mute || s.paused ? 0 : s.master * fade, 0.15)
    volume(weather.gain, s.rainSound * ins)
    volume(vehicle.gain, s.motionSound * adj)
    volume(amb.gain, s.ambient * ins)
    volume(storm.gain, s.thunder * ins * (s.relax ? 0.37 : 1))
    const levels = [
      (ev ? 0.015 : plane ? 0.092 : train ? 0.048 : 0.11) * (0.37 + 0.63 * move),
      ev ? 0.012 : 0.028 * move,
      0.07 + 0.46 * move,
      0.05 * move,
      s.rain * 0.24,
      s.rain * 0.39,
      s.windSound * (s.wind * 0.34 + move * 0.34),
      0.009 + (s.region === 8 || s.region === 14 ? 0.09 : 0),
      s.tunnel * 0.9 * move,
      s.passing * 0.46 || 0,
    ]
    let base =
      (train
        ? 35 + sp * 0.6
        : plane
          ? 41 + 0.19 * sp
          : bus
            ? 31 + mod(sp, 8) * 2.4
            : ev
              ? 220 + sp * 6
              : 39 + mod(sp, 9) * 4) +
      s.model * 1.19
    voices.forEach((v, i) => {
      volume(v.g.gain, levels[i], 0.16)
      if (i < 2) volume(v.src.frequency, base * (i ? (train ? 4.01 : 2.04) : 1), 0.18)
    })
    volume(voices[2].filter.frequency, (plane ? 310 : train ? 170 : 120) + sp * 2)
    volume(voices[4].filter.frequency, 1100 + ins * 2500)
    voices[4].stereo.pan.setTargetAtTime(0.65 * Math.sin(s.yaw), t, 0.18)
    voices[9].stereo.pan.setTargetAtTime(Math.sin(s.yaw + (s.passAngle || 0)), t, 0.09)
    if (s.paused) return
    if (train && Math.floor(s.distance / 13.1) !== joint) {
      joint = Math.floor(s.distance / 13.1)
      const pitch = 122 + Math.random() * 36
      for (let off of [0, Math.min(0.19, 2.1 / (sp + 1))]) {
        burst(vehicle, t + off, 0.32, pitch, move * 0.57, -0.26, 0.65)
        burst(vehicle, t + off + 0.01, 0.2, 850, move * 0.094, 0.4)
      }
    }
    if ((s.rain + s.snow) * 0.91 > Math.random() && t - tick > 0.042) {
      tick = t
      burst(
        weather,
        t,
        0.035 + Math.random() * 0.125,
        620 + Math.random() * 3200,
        0.045 + Math.random() * 0.083,
        Math.random() * 2 - 1,
        3,
      )
    }
    if (s.wiperPass != null && wiper !== s.wiperPass) {
      if (wiper >= 0) burst(vehicle, t, 0.49, 446, 0.104, 0.13, 0.5, '', 0.11)
      wiper = s.wiperPass
    }
    if (plane && lastPhase !== s.phase) {
      if (s.phase === 'Touchdown') burst(vehicle, t, 2, 89, 1.7)
      if (['Landing gear', 'Gear retraction'].includes(s.phase)) {
        burst(vehicle, t, 2.4, 122, 0.85)
        burst(vehicle, t + 0.12, 0.85, 640, 0.07, 0, 0.25, 'sine')
        burst(vehicle, t + 0.48, 1, 480, 0.05, 0, 0.25, 'sine')
      }
      lastPhase = s.phase
    }
    if (!plane && prev > 0.5 && sp <= 0.5 && t - chime > 6) {
      burst(vehicle, t, 2, 1150, 0.23, -0.6)
      chime = t
    }
    prev = sp
  }
  return {
    enable,
    update,
    thunder,
    get recordTrack() {
      return monitor?.stream.getAudioTracks()[0]
    },
    get active() {
      return ac?.state === 'running'
    },
  }
}
