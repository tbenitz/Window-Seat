import {
  vehicles,
  names,
  journeys,
  regions,
  initial,
  cameras,
  weather,
  weatherKeys,
  flightAt,
  presets,
  phase,
  clamp,
  mod,
} from './catalog.js'
const $ = (id) => document.getElementById(id)
const paths = {
  train:
    'M6 17h12c1 0 2-1 2-2V6c0-3-3-4-8-4S4 3 4 6v9c0 1 1 2 2 2Zm-2-7h16M8 6h8M8 13.5h.1m7.8 0h.1M8 17l-4 5m12-5 4 5M6 20h12',
  plane: 'm2 12 8-4 1-5a1 1 0 0 1 2 0l1 5 8 4v2l-8-2-.6 6 2.6 2v1l-4-1-4 1v-1l2.6-2-.6-6-8 2z',
  bus: 'M5 3h14q2 0 2 3v12H3V6q0-3 2-3Zm-2 9h18M4 6h16M7 15h1m8 0h1M6 18v3m12-3v3',
  car: 'M3 11l2-6h14l2 6v7H3zm0 0h18M7 14.5h1m8 0h1M5 18v2m14-2v2',
  map: 'm2 5 6-2 8 2 6-2v16l-6 2-8-2-6 2ZM8 3v16m8-14v16',
  seat: 'M5 3a2 2 0 0 1 2 2l2 8h9l2 3H7L3 5a2 2 0 0 1 2-2Zm5 13v4m6-4v4m-9 1h12',
  mountain: 'M1 20 9 5l5 9 3-6 6 12ZM6 11l3 1 2-2m5-7h.5',
  weather: 'M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.6 1 3.6 3.6 0 1 1 .4 7M9 14l-2 5m6-4-2 6m6-7-2 5',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  glass: 'M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0c0-4-5-8-7-12ZM8 14q0 3 3 4',
  storm: 'M13 2 4 14h7l-1 8 10-13h-8Z',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  audio: 'M4 10v4m4-9v14m4-16v18m4-14v10m4-8v6',
  sound: 'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
  silent: 'M3 9h4l5-4v14l-5-4H3Zm13 0 6 6m-6 0 6-6',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  screen: 'M2 4h20v13H2ZM12 17v3m-5 0h10',
  star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  hide: 'M3 3l18 18M9 5q7-2 13 7l-3 4m-3 2Q8 21 2 12l4-5m3 3q-1 5 4 5',
  close: 'M6 6l12 12M6 18 18 6',
  pause: 'M8 5v14m8-14v14',
  play: 'm6 4 13 8-13 8Z',
  shuffle: 'M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
  settings: 'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm6 10a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z',
  right: 'm9 5 7 7-7 7',
  plus: 'M5 12h14M12 5v14',
  snow: 'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3',
}
const icon = (k) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
  (k === 'pause' ? 3.4 : 1.65) +
  '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[k] +
  '"/></svg>'
const tabs = [
  'Journey',
  'Vehicle',
  'Seat',
  'Scenery',
  'Weather',
  'Glass',
  'Storm',
  'Time',
  'Audio',
  'Camera',
  'Display',
  'Saved',
]
const symbols = [
  'map',
  'train',
  'seat',
  'mountain',
  'weather',
  'glass',
  'storm',
  'time',
  'audio',
  'camera',
  'screen',
  'star',
]
const esc = (a) => String(a).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'),
  pad = (n) => String(n).padStart(2, '0')
const clock = (h) =>
  ((Math.floor(h) + 11) % 12) + 1 + ':' + pad(Math.floor(h * 60) % 60) + (h >= 12 ? ' PM' : ' AM')
const press = (a, sym, title, cls = '') =>
  '<button class="' +
  cls +
  '" data-act="' +
  a +
  '" title="' +
  title +
  '" aria-label="' +
  title +
  '">' +
  icon(sym) +
  '</button>'
const btn = (a, label, cls = '', symbol) =>
  '<button data-act="' + a + '" class="' + cls + '">' + (symbol ? icon(symbol) : '') + label + '</button>'
const grid = (items, cls = '') => '<div class="grid ' + cls + '">' + items.join('') + '</div>'
const header = (t) => '<h3>' + t + '</h3>',
  para = (t) => '<p>' + t + '</p>'
const defaults = {
  menu: 'o',
  presets: 'p',
  camera: 'c',
  vehicle: 'v',
  seat: 'b',
  pause: ' ',
  strike: 'l',
  thunder: 't',
  rain: 'r',
  region: 'g',
  audio: 'm',
  hide: 'h',
  full: 'f',
  interact: 'e',
  left: 'arrowleft',
  right: 'arrowright',
  faster: 'arrowup',
  slower: 'arrowdown',
}
const labels = [
  'Controls',
  'Journey presets',
  'Next camera',
  'Vehicle',
  'Seat',
  'Pause travel',
  'Lightning',
  'Preview thunder',
  'Toggle rain',
  'Random region',
  'Music player',
  'Hide interface',
  'Fullscreen',
  'Interact',
  'Left seat',
  'Right seat',
  'Speed up',
  'Slow down',
]
const climateFields = [
  ...weatherKeys,
  'weather',
  'evolve',
  'windDir',
  'cloudBase',
  'lightning',
  'near',
  'far',
  'frequency',
  'brightness',
  'branches',
  'delay',
  'thunder',
  'crack',
  'bass',
  'echo',
  'roll',
  'rumble',
  'insulation',
  'wetness',
  'dropSize',
  'dropDensity',
  'adhesion',
  'merging',
  'repellency',
  'trails',
  'dropSpeed',
  'refraction',
  'interiorDepth',
  'reflection',
  'condensation',
  'tint',
]
export function interfaceUI(api) {
  const { s, keys, lib, note, canvas } = api
  const panel = $('panel'),
    body = $('body'),
    doc = document.body
  let tab = 0,
    lastMove = performance.now(),
    hidden = false,
    drag = null,
    listen = '',
    freeBind = '',
    draft = null,
    viewName = '',
    desk = false
  let lastName = '',
    soundIsOn = false,
    headKey = '',
    mapKey = '',
    lastStats = 0
  const music = new Audio(),
    queue = []
  let at = -1,
    random = false,
    repeat = false,
    url = null
  music.volume = s.music
  function track(n, play = true) {
    if (!queue.length) return
    at = mod(n, queue.length)
    if (url) URL.revokeObjectURL(url)
    url = URL.createObjectURL(queue[at])
    music.src = url
    if (play) music.play().catch(() => note('Chrome could not play that file.'))
    if (tab === 8) refresh()
  }
  music.onended = () => {
    if (repeat) track(at)
    else if (random) track(Math.floor(Math.random() * queue.length))
    else if (at < queue.length - 1) track(at + 1)
  }
  const value = (key, v, unit) =>
    unit === '%' ? Math.round(v * 100) + '%' : unit === 'clock' ? clock(v) : +Number(v).toFixed(2) + unit
  const range = (k, label, min = 0, max = 1, step = 0.01, unit = '%') =>
    '<label>' +
    label +
    '<input type="range" min="' +
    min +
    '" max="' +
    max +
    '" step="' +
    step +
    '" data-key="' +
    k +
    '" data-unit="' +
    unit +
    '" value="' +
    s[k] +
    '"><output>' +
    value(k, s[k], unit) +
    '</output></label>'
  const check = (k, label) =>
    '<label>' + label + '<input type="checkbox" data-key="' + k + '" ' + (s[k] ? 'checked' : '') + '></label>'
  const select = (k, label, options, val = s[k]) => {
    let entries = Array.isArray(options) ? options.map((v) => [v, v]) : Object.entries(options)
    return (
      '<label>' +
      label +
      '<select data-key="' +
      k +
      '">' +
      entries
        .map(
          ([v, l]) =>
            '<option value="' +
            esc(v) +
            '" ' +
            (String(v) === String(val) ? 'selected' : '') +
            '>' +
            esc(l) +
            '</option>',
        )
        .join('') +
      '</select></label>'
    )
  }
  const group = (title, text, show = false) =>
    '<details ' + (show ? 'open' : '') + '><summary>' + title + '</summary>' + text + '</details>'
  const weatherList = Object.keys(weather)
  const times = {
    0: 'Endless',
    5: '5 minutes',
    15: '15 minutes',
    30: '30 minutes',
    60: '1 hour',
    120: '2 hours',
    240: '4 hours',
    480: '8 hours',
  }
  const varSpeed = () =>
    range('rate', 'Travel speed', 0.2, 2, 0.05, '×') + select('boost', 'Simulation rate', [1, 2, 4, 8, 16])
  function map() {
    let idx = s.routeIdx,
      r = s.route,
      seg = s.duration ? (s.duration * 60) / r.length : s.span,
      f = Math.min(1, s.routeClock / seg)
    const path = 'M4 49Q48 58 83 31T159 32T237 34T335 14'
    const l = 335 * f
    return (
      '<div class="row"><b>' +
      regions[s.region] +
      '</b><span>' +
      regions[s.nextRegion] +
      '</span></div><svg viewBox="0 0 340 75" class="map"><g fill="none" stroke="#748e81" stroke-width=".85" opacity=".6">' +
      Array.from(
        { length: 9 },
        (_, i) => '<path d="M-5 ' + (i * 6 + 4) + ' q44 -26 100 -2t90 -5t90 9t80 -3"/>',
      ).join('') +
      '</g><path id="routePath" d="' +
      path +
      '" fill="none" stroke="#a4b0ae" stroke-width="2" stroke-dasharray="3 5"/><path d="' +
      path +
      '" fill="none" stroke="#ffcd8e" stroke-dasharray="' +
      l +
      ' 600" stroke-width="2.5"/><g fill="#ffda9c"><circle cx="4" cy="49" r="4"/><circle cx="335" cy="14" r="4"/><circle id="loc" r="5" stroke="#243534" stroke-width="2"/></g></svg><div class="row"><span>' +
      Math.max(0, s.distance / 1000).toFixed(1) +
      ' km · ' +
      Math.round(s.speed * 3.6) +
      ' km/h</span><span>' +
      (s.duration ? Math.ceil(Math.max(0, s.duration - s.elapsed / 60)) + ' min left' : 'Endless') +
      '</span></div>'
    )
  }
  function routeUpdate() {
    if (panel.hidden || tab !== 0 || !$('liveMap')) return
    $('liveMap').innerHTML = map()
    let p = $('routePath'),
      dot = $('loc'),
      f = Math.min(1, s.routeClock / (s.duration ? (s.duration * 60) / s.route.length : s.span)),
      pt = p.getPointAtLength(f * p.getTotalLength())
    dot.setAttribute('cx', pt.x)
    dot.setAttribute('cy', pt.y)
  }
  function build() {
    const road = ['bus', 'car'].includes(s.kind),
      plane = s.kind === 'plane',
      train = s.kind === 'train'
    let h = '',
      name = tabs[tab]
    if (tab === 0) {
      name = 'Your journey'
      if (!draft) draft = s.route.slice()
      h =
        '<div id="liveMap" class="card"></div>' +
        grid([btn('save', 'Save journey', '', 'star'), btn('random', 'Surprise me', '', 'shuffle')])
      h += group(
        'Plan a custom route',
        para(
          'Fictional routes inspired by real landscapes. Choose your vehicle, seat and weather in the tabs above.',
        ) +
          draft
            .map(
              (v, i) =>
                '<div class="row saved"><span>' +
                (i === 0 ? 'Start' : i === draft.length - 1 ? 'End' : 'Via ' + i) +
                '</span><select class="wide" data-key="via' +
                i +
                '">' +
                regions
                  .map(
                    (r, j) =>
                      '<option value="' + j + '" ' + (v === j ? 'selected' : '') + '>' + r + '</option>',
                  )
                  .join('') +
                '</select>' +
                (draft.length > 1 ? press('remove:' + i, 'close', 'Remove stop') : '') +
                '</div>',
            )
            .join('') +
          grid([btn('append', 'Add region', '', 'plus'), btn('route', 'Start route', 'cream', 'play')]) +
          select('duration', 'Journey length', times) +
          select('mode', 'After last region', ['Endless', 'Repeat']) +
          range('span', 'Region duration', 30, 600, 5, 's') +
          para('Region duration applies to endless trips. Timed trips divide the available time equally.') +
          varSpeed(),
        desk,
      )
      h +=
        header('Curated journeys · 25') +
        journeys
          .map(([label, k, m, seq, w], i) =>
            btn(
              'trip:' + i,
              '<em>' +
                pad(i + 1) +
                '</em><span><b>' +
                label +
                '</b><small>' +
                vehicles[k][m] +
                ' · ' +
                weatherList[w] +
                '</small></span>' +
                icon('right'),
              'item',
            ),
          )
          .join('')
    }
    if (tab === 1) {
      name = 'Choose a vehicle'
      h =
        grid(
          Object.keys(vehicles).map((k) => btn('kind:' + k, names[k], k === s.kind ? 'active' : '', k)),
          'four',
        ) +
        grid(vehicles[s.kind].map((v, i) => btn('model:' + i, v, i === s.model ? 'active' : ''))) +
        btn('favorite', 'Favorite this seat & vehicle', 'wide', 'star')
      if (plane)
        h +=
          header('Flight') +
          select('flight', 'Start at', Object.keys(flightAt)) +
          para('Choose Gate for the complete 7-minute flight cycle. Endless holds cruise altitude.')
      else if (s.kind === 'car')
        h +=
          check('manual', 'Manual driving') +
          para('W and S accelerate and brake. A and D steer within the travel lanes.')
      else
        h +=
          select('stops', 'Stops', ['Never', 'Occasional', 'Scheduled', 'Frequent']) +
          range('dwell', 'Stop duration', 4, 90, 1, 's')
      h += header('Travel') + varSpeed() + range('traffic', 'Traffic') + range('passengers', 'Passengers')
    }
    if (tab === 2) {
      name = 'Choose your seat'
      let seats = ['front', 'left', 'right', ...(s.kind === 'car' ? [] : ['aisle']), 'rear']
      if ((train && s.model === 3) || (s.kind === 'bus' && s.model === 2)) seats.push('upper', 'lower')
      if (
        (train && s.model === 2) ||
        (s.kind === 'bus' && [3, 5].includes(s.model)) ||
        (s.kind === 'car' && s.model === 7)
      )
        seats.push('bed')
      h =
        '<div class="seatMap">' +
        seats
          .map((k) =>
            btn(
              'seat:' + k,
              {
                front: plane ? 'Forward row' : 'Front',
                left: 'Left',
                right: plane ? 'Wing seat' : 'Right',
                aisle: 'Aisle',
                rear: 'Rear',
                upper: 'Upper level',
                lower: 'Lower level',
                bed: 'Lie down',
              }[k],
              (s.seat === k ? 'active ' : '') + (['front', 'rear', 'aisle', 'bed'].includes(k) ? 'both' : ''),
              'seat',
            ),
          )
          .join('') +
        '</div>'
      h +=
        range('recline', 'Recline') +
        range('light', 'Cabin lights') +
        check('reading', 'Reading light') +
        check('tray', 'Table & accessories')
      if (plane) h += range('shade', 'Window shade')
      else h += range('curtain', 'Curtains') + check('open', 'Open window')
      h += range('temperature', 'Temperature', 10, 30, 1, '°C') + range('vent', 'Ventilation')
    }
    if (tab === 3) {
      name = 'Landscapes'
      h =
        select('season', 'Season', ['spring', 'summer', 'autumn', 'winter']) +
        '<label>World seed<input type="number" min="0" max="2147483647" data-key="seed" value="' +
        s.seed +
        '"></label>' +
        grid([btn('seed', 'New seed', '', 'shuffle'), btn('region', 'Random region', '', 'mountain')]) +
        grid(regions.map((r, i) => btn('region:' + i, r, i === s.region ? 'active' : ''))) +
        range('forest', 'Forest density') +
        range('buildings', 'Buildings') +
        range('elevation', 'Elevation', 0.5, 1.8, 0.1, '×')
    }
    if (tab === 4) {
      h =
        select('weather', 'Weather', weatherList) +
        check('evolve', 'Moving weather fronts') +
        range('rainfall', 'Rain intensity') +
        range('cloudCover', 'Cloud cover') +
        range('cloudBase', 'Cloud height', 450, 4200, 50, 'm') +
        range('fogLevel', 'Fog') +
        range('windSpeed', 'Wind speed') +
        range('windDir', 'Wind direction', -1, 1, 0.01, '') +
        range('snowfall', 'Snowfall') +
        range('wetness', 'Surface wetness') +
        range('storm', 'Storm activity') +
        grid([
          btn('randomweather', 'Randomize', '', 'shuffle'),
          btn('climatesave', 'Save weather', '', 'star'),
        ]) +
        btn('resetweather', 'Restore weather defaults', 'wide')
    }
    if (tab === 5) {
      name = 'Rain & glass'
      h =
        (road
          ? select('wipers', 'Wipers', ['auto', 'off', 'intermittent', 'slow', 'fast']) +
            btn('windshield', 'Face the windshield', 'wide')
          : '') +
        range('condensation', 'Condensation') +
        btn('wipe', wipeMode ? 'Done drawing' : 'Wipe or draw on glass', wipeMode ? 'wide active' : 'wide') +
        range('reflection', 'Reflection') +
        range('interiorDepth', 'Building window depth') +
        range('refraction', 'Refraction') +
        range('dirt', 'Dust & marks') +
        range('tint', 'Tint') +
        header('Water on the window') +
        range('rainfall', 'Rain intensity') +
        range('dropDensity', 'Droplet density') +
        range('dropSize', 'Droplet size') +
        range('dropSpeed', 'Movement') +
        range('adhesion', 'Adhesion') +
        range('merging', 'Merging') +
        range('trails', 'Trail persistence') +
        range('repellency', 'Repellency')
    }
    if (tab === 6) {
      name = 'Lightning & thunder'
      h =
        grid([btn('strike', 'Strike', '', 'storm'), btn('thunder', 'Preview thunder', '', 'audio')]) +
        check('lightning', 'Automatic lightning') +
        check('reduced', 'Reduced flashes') +
        check('sheet', 'Sheet lightning only') +
        range('frequency', 'Strike frequency') +
        range('near', 'Near limit', 0.1, 5, 0.05, 'km') +
        range('far', 'Far limit', 1, 10, 0.1, 'km') +
        range('brightness', 'Brightness') +
        range('branches', 'Branching') +
        header('Rolling thunder') +
        check('delay', 'Distance delay · 343 m/s') +
        range('thunder', 'Volume') +
        range('crack', 'Initial crack') +
        range('bass', 'Deep bass') +
        range('roll', 'Rumble') +
        range('rumble', 'Duration', 10, 30, 1, 's') +
        range('echo', 'Echo') +
        range('insulation', 'Cabin insulation')
    }
    if (tab === 7) {
      name = 'Light & time'
      h =
        select('clock', 'Clock', ['Travel', 'Frozen', 'Local']) +
        range('hour', 'Time of day', 0, 23.99, 0.01, 'clock') +
        grid(
          ['Dawn', 'Noon', 'Sunset', 'Night'].map((v, i) => btn('hour:' + i, v)),
          'four',
        ) +
        range('timeRate', 'Clock speed', 1, 240, 1, '×') +
        range('sunrise', 'Sunrise', 3, 9, 0.1, 'clock') +
        range('sunset', 'Sunset', 15, 22, 0.1, 'clock') +
        range('sun', 'Sunlight', 0, 2, 0.02, '×') +
        range('moon', 'Moonlight', 0, 2, 0.02, '×') +
        range('light', 'Cabin lights') +
        header('Relaxation') +
        btn('relax', s.relax ? 'End relaxation' : 'Start relaxation', 'wide', 'time') +
        select('sleep', 'Sleep timer', {
          0: 'Off',
          15: '15 min',
          30: '30 min',
          45: '45 min',
          60: '1 hour',
          120: '2 hours',
          240: '4 hours',
          480: '8 hours',
        }) +
        check('autoDim', 'Dim in relaxation mode') +
        check('low', 'Audio only') +
        check('wake', 'Keep screen awake') +
        para('Relaxation quiets thunder and motion. Move the pointer or press H to bring controls back.')
    }
    if (tab === 8) {
      name = 'Sound & music'
      h =
        check('mute', 'Mute all') +
        range('master', 'Master volume') +
        range('motionSound', 'Vehicle') +
        range('rainSound', 'Rain on glass') +
        range('windSound', 'Wind') +
        range('ambient', 'Environment') +
        range('thunder', 'Thunder') +
        header('Personal music') +
        '<input class="wide" type="file" id="musicFiles" accept="audio/*" multiple>' +
        para('Choose local tracks. Music stays on this device.') +
        grid([btn('storeMusic', 'Save playlist'), btn('loadMusic', 'Load saved')]) +
        range('music', 'Music volume')
      if (queue.length)
        h +=
          grid(
            [btn('prev', 'Previous'), btn('musicPlay', music.paused ? 'Play' : 'Pause'), btn('next', 'Next')],
            'three',
          ) +
          '<input aria-label="Seek track" type="range" class="wide" id="seek" min="0" max="1000" value="0">' +
          grid([
            btn('shuffle', 'Shuffle', random ? 'active' : ''),
            btn('repeat', 'Repeat', repeat ? 'active' : ''),
          ]) +
          queue
            .map((file, i) => btn('track:' + i, esc(file.name), i === at ? 'item active' : 'item'))
            .join('')
    }
    if (tab === 9) {
      name = 'Camera'
      h =
        grid(Object.keys(cameras).map((c) => btn('cam:' + c, cameras[c], s.camera === c ? 'active' : ''))) +
        para(
          'Drag to look around. Scroll to lean or zoom. In free camera, move with WASD, Q and Z. Hold Shift for speed.',
        ) +
        range('zoom', 'Field of view', 26, 98, 1, '°') +
        range('lean', 'Lean in') +
        range('focus', 'Focus on glass') +
        range('sensitivity', 'Look sensitivity', 0.25, 2, 0.05, '×') +
        range('vibration', 'Vehicle motion') +
        range('turbulence', 'Turbulence') +
        check('stabilize', 'Stabilize view') +
        grid([btn('viewSave', 'Save camera', '', 'star'), btn('capture', 'Screenshot', '', 'camera')]) +
        btn('record', api.recording() ? 'Stop & save recording' : 'Record video · up to 3 min', 'wide')
    }
    if (tab === 10) {
      name = 'Display & controls'
      h =
        grid(presets.map((p, i) => btn('quality:' + i, p, s.quality === i ? 'active' : ''))) +
        check('adaptive', 'Adaptive resolution') +
        check('stats', 'Performance overlay') +
        range('exposure', 'Exposure', 0.5, 2, 0.02, '×') +
        range('glare', 'Glare') +
        range('bloom', 'Bloom') +
        range('reflection', 'Reflection') +
        range('interiorDepth', 'Building window depth') +
        grid([btn('full', 'Fullscreen', '', 'full'), btn('hide', 'Hide controls', '', 'hide')]) +
        check('gamepad', 'Gamepad') +
        para('Gamepad sticks look and lean. A pauses, B changes camera.') +
        group(
          'Keyboard shortcuts',
          Object.keys(defaults)
            .map(
              (action, i) =>
                '<div class="row saved"><span>' +
                labels[i] +
                '</span>' +
                btn(
                  'bind:' + action,
                  listen === action
                    ? 'Press key'
                    : esc((lib.bindings[action] || defaults[action]).replace(' ', 'Space').toUpperCase()),
                ) +
                '</div>',
            )
            .join('') + btn('resetKeys', 'Reset shortcuts', 'wide'),
          !!listen,
        )
    }
    if (tab === 11) {
      name = 'Saved journeys'
      h =
        grid([btn('save', 'Save here', '', 'star'), btn('resume', 'Resume last', '', 'play')]) +
        para('Saves include the vehicle, seat, location, route, weather and world seed.')
      for (const [key, title] of [
        ['favorites', 'Favorite seats'],
        ['saves', 'Journeys & locations'],
        ['climates', 'Weather'],
        ['views', 'Cameras'],
      ]) {
        h +=
          header(title) +
          (lib[key].length
            ? lib[key]
                .map(
                  ({ label }, i) =>
                    '<div class="row saved">' +
                    btn('load:' + key + ':' + i, esc(label), 'save') +
                    press('delete:' + key + ':' + i, 'close', 'Remove') +
                    '</div>',
                )
                .join('')
            : para('Nothing saved yet.'))
      }
      h +=
        header('Travel log') +
        para((s.odometer / 1000).toFixed(1) + ' km · ' + Math.floor(s.rideTime / 60) + ' minutes on the move')
    }
    return '<h2>' + name + '</h2>' + h
  }
  let wipeMode = false,
    lastPad = 0,
    sessionStart = lib.last ? structuredClone(lib.last) : null
  function refresh(reset = false) {
    if (panel.hidden) return
    const top = reset ? 0 : body.scrollTop,
      opened = reset ? [] : [...body.querySelectorAll('details')].map((el) => el.open)
    $('tabs').innerHTML = tabs
      .map((t, i) => btn('tab:' + i, t, tab === i ? 'current' : '', i === 1 ? s.kind : symbols[i]))
      .join('')
    body.innerHTML = build()
    if (!reset)
      body.querySelectorAll('details').forEach((el, i) => {
        if (opened[i] !== undefined) el.open = opened[i]
      })
    routeUpdate()
    body.scrollTop = top
  }
  function reveal() {
    hidden = false
    lastMove = performance.now()
    doc.classList.remove('hide')
  }
  function close() {
    panel.hidden = true
    listen = ''
    doc.classList.remove('menu')
    reveal()
    canvas.focus()
  }
  function open(n = 0) {
    tab = n
    listen = ''
    panel.hidden = false
    doc.classList.add('menu')
    refresh(true)
  }
  const hide = () => {
    close()
    doc.classList.add('hide')
    hidden = true
  }
  function favorite(key, label, data) {
    lib[key].unshift({ label, data })
    api.save()
    note('Saved · ' + label)
    refresh()
  }
  function run(command) {
    const [a, b, index] = command.split(':')
    let i = +b
    if (a === 'tab') open(i)
    else if (a === 'menu') panel.hidden ? open(0) : close()
    else if (a === 'presets') {
      open(0)
      body.querySelector('.item')?.scrollIntoView({ block: 'start' })
    } else if (a === 'vehicle') open(1)
    else if (a === 'seat' && !b) open(2)
    else if (a === 'audio') open(8)
    else if (a === 'close') close()
    else if (a === 'pause') {
      api.playPause()
      reveal()
    } else if (a === 'sound') {
      if (soundIsOn) s.mute = true
      else {
        s.mute = false
        api.audio.enable()
      }
      reveal()
    } else if (a === 'hide') doc.classList.contains('hide') ? reveal() : hide()
    else if (a === 'full') {
      let task = document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen?.()
      task?.catch(() => note('Fullscreen is unavailable here'))
    } else if (a === 'trip' || a === 'random') {
      draft = null
      api.journey(a === 'trip' ? i : Math.floor(Math.random() * 25))
    } else if (a === 'kind' || a === 'model') {
      api.vehicle(a === 'kind' ? b : s.kind, a === 'kind' ? 0 : i)
    } else if (a === 'cam' || a === 'camera') {
      const cams = Object.keys(cameras)
      api.setView(a === 'cam' ? b : cams[(cams.indexOf(s.camera) + 1) % cams.length])
      refresh()
    } else if (a === 'seat' || a === 'left' || a === 'right' || a === 'windshield') {
      api.seat(a === 'seat' ? b : a === 'windshield' ? 'front' : a)
      if (a === 'windshield') close()
    } else if (a === 'faster' || a === 'slower') {
      s.rate = clamp(+(s.rate + (a === 'faster' ? 0.1 : -0.1)).toFixed(2), 0.2, 2)
      note('Travel speed · ' + s.rate + '×')
      refresh()
    } else if (a === 'region') {
      api.setRegion(b ? i : Math.floor(Math.random() * 20))
      draft = null
      refresh()
    } else if (a === 'seed') {
      s.seed = Math.floor(Math.random() * 99999999)
      refresh()
    } else if (a === 'hour') {
      s.hour = [s.sunrise, 12, s.sunset - 0.38, 23][i]
      s.clock = 'Frozen'
      refresh()
    } else if (a === 'quality') {
      s.quality = i
      api.quality()
      refresh()
    } else if (a === 'append') {
      if (draft.length < 20) draft.push((draft.at(-1) + 1) % 20)
      refresh()
    } else if (a === 'remove') {
      draft.splice(i, 1)
      refresh()
    } else if (a === 'route') {
      api.route(draft)
      s.paused = false
      s.low = false
      close()
      note('Journey started')
    } else if (a === 'rain') {
      api.climate(s.rainfall > 0.04 ? 'Partly cloudy' : 'Heavy rain')
      refresh()
    } else if (a === 'strike') api.strike()
    else if (a === 'thunder') api.thunder()
    else if (a === 'wipe') {
      wipeMode = !wipeMode
      if (wipeMode) {
        if (s.condensation < 0.3) s.condensation = 0.54
        close()
        note('Drag to wipe · Escape to look around')
      } else refresh()
    } else if (a === 'resetweather' || a === 'randomweather') {
      if (a === 'resetweather') for (let k of climateFields) s[k] = initial[k]
      else api.climate(weatherList[Math.floor(Math.random() * weatherList.length)])
      refresh()
    } else if (a === 'interact') {
      if (s.kind === 'plane') s.shade = s.shade > 0.5 ? 0 : 1
      else if (s.kind === 'car') s.open = !s.open
      else s.reading = !s.reading
      refresh()
    } else if (a === 'save')
      favorite(
        'saves',
        regions[s.region] +
          ' · ' +
          vehicles[s.kind][s.model] +
          ' · ' +
          (s.distance / 1000).toFixed(1) +
          ' km',
        api.snap(),
      )
    else if (a === 'favorite')
      favorite('favorites', vehicles[s.kind][s.model] + ' · ' + s.seat, {
        kind: s.kind,
        model: s.model,
        seat: s.seat,
      })
    else if (a === 'climatesave')
      favorite(
        'climates',
        s.weather + ' · ' + Math.round(100 * s.rainfall) + '% rain',
        Object.fromEntries(climateFields.map((k) => [k, s[k]])),
      )
    else if (a === 'viewSave')
      favorite('views', cameras[s.camera] + ' · ' + vehicles[s.kind][s.model], {
        camera: s.camera,
        seat: s.seat,
        yaw: s.yaw,
        pitch: s.pitch,
        lean: s.lean,
        zoom: s.zoom,
        kind: s.kind,
        model: s.model,
        position: api.getFree(),
      })
    else if (a === 'resume') {
      if (sessionStart || lib.last) {
        api.restore(sessionStart || lib.last)
        draft = null
        close()
      } else note('No earlier journey yet')
    } else if (a === 'load') {
      const d = lib[b][+index].data
      if (b === 'saves') {
        api.restore(d)
        draft = null
      } else if (b === 'favorites' || b === 'views') {
        api.vehicle(d.kind, d.model)
        api.seat(d.seat)
        Object.assign(s, d)
        if (d.position) api.setFree(d.position)
      } else Object.assign(s, d)
      close()
    } else if (a === 'delete') {
      lib[b].splice(+index, 1)
      api.save()
      refresh()
    } else if (a === 'relax') {
      s.relax = !s.relax
      if (s.relax) {
        s.duration = 0
        if (s.paused) api.playPause()
        api.setView('seat')
        hide()
      } else refresh()
    } else if (a === 'capture') api.capture()
    else if (a === 'record') api.record()
    else if (a === 'bind') {
      listen = b
      refresh()
    } else if (a === 'resetKeys') {
      lib.bindings = {}
      listen = ''
      api.save()
      refresh()
    } else if (a === 'storeMusic') {
      if (!queue.length) {
        note('Choose music files first')
        return
      }
      let tx = api.write('playlist', queue)
      if (tx) tx.oncomplete = () => note('Playlist saved on this device')
    } else if (a === 'loadMusic')
      api
        .read('playlist')
        .then((q) => {
          if (q?.length) {
            queue.splice(0, queue.length, ...q)
            track(0, false)
          } else note('No saved playlist yet')
        })
        .catch(() => note('Playlist unavailable'))
    else if (a === 'track') track(i)
    else if (a === 'musicPlay') {
      if (music.paused) music.play().catch(() => note('Unable to play'))
      else music.pause()
      refresh()
    } else if (a === 'prev' || a === 'next') track(at + (a === 'prev' ? -1 : 1))
    else if (a === 'shuffle') {
      random = !random
      refresh()
    } else if (a === 'repeat') {
      repeat = !repeat
      refresh()
    }
  }
  $('close').innerHTML = icon('close')
  $('close').onclick = close
  $('route').onclick = $('brand').onclick = () => open(0)
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-act]')
    if (button) run(button.dataset.act)
  })
  function input(e) {
    let el = e.target,
      k = el.dataset.key
    if (el.id === 'musicFiles') {
      queue.push(...el.files)
      if (at < 0 && queue.length) track(0)
      refresh()
      return
    }
    if (el.id === 'seek') {
      if (music.duration) music.currentTime = (music.duration * el.value) / 1000
      return
    }
    if (!k) return
    let v = el.type === 'checkbox' ? el.checked : typeof s[k] === 'number' ? Number(el.value) : el.value
    if (k.startsWith('via')) {
      draft[+k.slice(3)] = +v
      return
    }
    if (k === 'seed') v = clamp(Math.floor(v), 0, 2147483647)
    if (k === 'hour' && s.clock === 'Local') {
      s.clock = 'Frozen'
      body.querySelector('[data-key="clock"]').value = 'Frozen'
    }
    if (k === 'weather') api.climate(v)
    else s[k] = v
    if (el.type === 'range') el.nextElementSibling.textContent = value(k, v, el.dataset.unit)
    if (k === 'sleep') api.timer(v)
    if (k === 'wake') api.wake()
    if (k === 'manual' && v) {
      api.seat('front')
      close()
      note('W / S speed · A / D steer')
    }
    if (k === 'flight') {
      s.flightClock = flightAt[v]
      phase(s, 0)
      s.rain = s.altitude < s.cloudBase ? s.rainfall : 0
      api.setView('seat')
    }
    if (k === 'weather' || k === 'flight') refresh()
  }
  body.addEventListener('input', (e) => {
    if (['seed', 'elevation', 'forest', 'buildings'].includes(e.target.dataset.key)) {
      const el = e.target
      if (el.type === 'range')
        el.nextElementSibling.textContent = value(el.dataset.key, el.value, el.dataset.unit)
    } else input(e)
  })
  body.addEventListener('change', (e) => {
    if (['seed', 'elevation', 'forest', 'buildings'].includes(e.target.dataset.key)) input(e)
  })
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase()
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (k === 'escape') {
      if (wipeMode) {
        wipeMode = false
        note('Look around')
      } else close()
      return
    }
    if (listen) {
      e.preventDefault()
      const prev = Object.keys(defaults).find((a) => (lib.bindings[a] ?? defaults[a]) === k)
      if (prev) lib.bindings[prev] = lib.bindings[listen] ?? defaults[listen]
      lib.bindings[listen] = k
      listen = ''
      api.save()
      refresh()
      return
    }
    if (['INPUT', 'SELECT'].includes(e.target.tagName) && !panel.hidden) return
    keys.add(k)
    const a = Object.keys(defaults).find((a) => (lib.bindings[a] ?? defaults[a]) === k)
    if (a) {
      e.preventDefault()
      if (!e.repeat || a === 'faster' || a === 'slower') run(a)
    }
  })
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()))
  const wipe = (e) => api.wipe(e.clientX / innerWidth, e.clientY / innerHeight)
  canvas.addEventListener('pointerdown', (e) => {
    if (!panel.hidden) {
      close()
      return
    }
    reveal()
    drag = { x: e.clientX, y: e.clientY, mode: e.button === 2 || wipeMode || e.shiftKey }
    canvas.setPointerCapture(e.pointerId)
    if (drag.mode) wipe(e)
  })
  canvas.oncontextmenu = (e) => e.preventDefault()
  window.addEventListener('pointermove', (e) => {
    if (!hidden || s.relax) reveal()
    if (!drag) return
    if (drag.mode) {
      wipe(e)
      return
    }
    let dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    drag.x = e.clientX
    drag.y = e.clientY
    let speed = 0.0036 * s.sensitivity * (s.zoom / 64)
    s.yaw += dx * speed
    s.pitch = clamp(s.pitch + dy * speed, -1.44, 1.41)
  })
  for (let evt of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(evt, () => (drag = null))
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault()
      if (s.camera === 'seat' && (s.lean > 0 || e.deltaY < 0) && s.lean < 1)
        s.lean = clamp(s.lean - e.deltaY * 0.0017)
      else if (s.camera === 'seat' && s.lean === 1 && e.deltaY > 0 && s.zoom >= 64) s.lean = 0.86
      else s.zoom = clamp(s.zoom + e.deltaY * 0.034, 26, 98)
    },
    { passive: false },
  )
  function padInput(dt) {
    let p = navigator.getGamepads?.()?.[0]
    if (!p) return
    const axis = (i) => (Math.abs(p.axes[i]) > 0.14 ? p.axes[i] : 0)
    s.yaw -= axis(0) * dt * 1.9
    s.pitch = clamp(s.pitch - axis(1) * dt * 1.5, -1.4, 1.4)
    s.lean = clamp(s.lean - axis(3) * dt)
    const n = p.buttons[0]?.pressed ? 1 : p.buttons[1]?.pressed ? 2 : 0
    if (n && !lastPad) run(n === 1 ? 'pause' : 'camera')
    lastPad = n
  }
  function update(stats, active) {
    const now = performance.now()
    if (!hidden && panel.hidden && now - lastMove > 5500 && !s.paused && !drag) doc.classList.add('hide')
    soundIsOn = active && !s.mute
    const tag =
      s.kind +
      s.model +
      s.region +
      s.weather +
      Math.floor(s.hour * 60) +
      s.paused +
      s.phase +
      soundIsOn +
      s.low
    if (tag !== headKey) {
      $('utilities').innerHTML =
        press('sound', soundIsOn ? 'sound' : 'silent', soundIsOn ? 'Mute sound' : 'Enable sound') +
        press('hide', 'hide', 'Hide interface (H)') +
        press('full', 'full', 'Fullscreen (F)')
      $('transport').innerHTML =
        press('pause', s.paused ? 'play' : 'pause', s.paused ? 'Resume' : 'Pause', 'glass') +
        '<button data-act="menu" id="settings" aria-label="Controls">' +
        icon('settings') +
        'Controls</button>'
      $('overline').innerHTML = icon(s.kind) + vehicles[s.kind][s.model]
      $('place').textContent = regions[s.region]
      $('line').innerHTML =
        icon(s.snowfall > 0.2 ? 'snow' : s.storm > 0.4 ? 'storm' : s.rainfall > 0.04 ? 'weather' : 'sun') +
        s.weather +
        '<i></i>' +
        clock(s.hour) +
        (s.kind === 'plane' ? '<i></i>' + s.phase : s.low ? '<i></i>Audio only' : '')
      headKey = tag
    }
    music.volume = clamp(s.music * s.master * api.fade())
    music.muted = s.mute
    if ($('seek') && music.duration) $('seek').value = (1000 * music.currentTime) / music.duration
    if (now - lastStats > 900) {
      lastStats = now
      routeUpdate()
      let h = body.querySelector('[data-key="hour"]')
      if (h && document.activeElement !== h) {
        h.value = s.hour
        h.nextElementSibling.textContent = clock(s.hour)
      }
      $('stats').hidden = !s.stats
      if (s.stats)
        $('stats').textContent = [
          stats.fps.toFixed(1) +
            ' FPS · ' +
            (1000 / Math.max(0.1, stats.fps)).toFixed(1) +
            ' ms · ' +
            canvas.width +
            '×' +
            canvas.height,
          stats.draws + ' draws · ' + Math.round(stats.tris / 1000) + 'k triangles',
          stats.geometries + ' meshes · ' + stats.textures + ' textures',
          s.chunks + ' sections · ' + s.activeTraffic + ' traffic',
          s.particles + ' particles · ' + s.droplets + ' droplets',
          (s.waterMS || 0).toFixed(2) + ' ms water CPU · ' + s.glassCalls + ' glass draws',
          regions[s.region] + ' · ' + (s.distance / 1000).toFixed(2) + ' km',
          Math.round(s.speed * 3.6) + ' km/h · ' + Math.round(s.altitude) + ' m AGL',
          performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MiB JS heap' : '',
        ].join('\n')
    }
  }
  update({ fps: 0 }, false)
  return { refresh, close, open, run, routeUpdate, pad: padInput, update }
}
