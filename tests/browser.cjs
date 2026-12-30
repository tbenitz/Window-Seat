const { chromium } = require('playwright'),
  http = require('node:http'),
  fs = require('node:fs'),
  assert = require('node:assert/strict')
;(async () => {
  let srv = http.createServer((q, r) => {
    let path = q.url.split('?')[0].replace(/^\/Window-Seat\//, '')
    if (!path) path = 'index.html'
    if (
      ![
        'index.html',
        'assets/window.css',
        'assets/mark.svg',
        'assets/journey.js',
        'Window-Seat-Offline.html',
      ].includes(path)
    ) {
      r.writeHead(404)
      r.end()
      return
    }
    r.writeHead(200, {
      'Content-Type': path.endsWith('js')
        ? 'application/javascript'
        : path.endsWith('css')
          ? 'text/css'
          : path.endsWith('svg')
            ? 'image/svg+xml'
            : 'text/html',
    })
    r.end(fs.readFileSync('' + path))
  })
  await new Promise((res) => srv.listen(0, '127.0.0.1', res))
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
    args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage', '--disable-gpu-sandbox'],
    headless: true,
  })
  try {
    const p = await b.newPage({ viewport: { width: 1024, height: 600 } })
    let errs = []
    p.on('response', (r) => console.log(r.status(), r.url()))
    p.on('console', (m) => {
      if (m.type() === 'error') errs.push(m.text().slice(0, 300))
    })
    p.on('pageerror', (e) => errs.push(e.message))
    await p.addInitScript(() => (window.requestAnimationFrame = () => 0))
    const base = 'http://127.0.0.1:' + srv.address().port + '/Window-Seat/'
    await p.goto(base + '?inspect')
    await p.waitForFunction(() => window.sim, null, { polling: 150, timeout: 60000 })
    console.log(
      'main',
      await p.evaluate(() => {
        sim.render(0.03)
        sim.renderer.getContext().finish()
        return [sim.s.kind, sim.s.droplets, sim.renderer.info.render.calls]
      }),
    )
    await p.keyboard.press('o')
    await p.evaluate(() => {
      let click = (id) => document.querySelector('[data-act="' + id + '"]').click()
      click('append')
      click('route')
      click('menu')
      click('tab:4')
      const opt = document.querySelector('select[data-key=weather]')
      opt.value = 'Snow'
      opt.dispatchEvent(new Event('input', { bubbles: true }))
      click('tab:1')
      click('kind:bus')
      click('model:2')
      click('tab:2')
      click('seat:lower')
      click('tab:11')
      click('save')
      if (sim.s.kind !== 'bus' || sim.s.model !== 2 || sim.s.seat !== 'lower' || sim.s.weather !== 'Snow')
        throw Error('choice')
    })
    await p.waitForTimeout(250)
    await p.reload()
    await p.waitForFunction(() => window.sim, null, { polling: 150, timeout: 60000 })
    assert.deepEqual(
      await p.evaluate(() => {
        sim.ui.run('resume')
        return [sim.s.kind, sim.s.model, sim.s.weather, sim.s.seat, sim.s.route]
      }),
      ['bus', 2, 'Snow', 'lower', [0, 16, 1, 17, 3, 4]],
    )
    await p.setViewportSize({ width: 390, height: 760 })
    assert.deepEqual(
      await p.evaluate(() => {
        let clipped = []
        for (let t = 0; t < 12; t++) {
          sim.ui.open(t)
          let b = document.getElementById('body')
          if (b.scrollWidth > b.clientWidth + 3) clipped.push(t)
        }
        return clipped
      }),
      [],
    )
    await p.addInitScript(() => {
      for (let key of ['sessionStorage', 'indexedDB'])
        Object.defineProperty(window, key, {
          get() {
            throw new Error('Blocked')
          },
        })
    })
    await p.goto('file://' + process.cwd() + '/Window-Seat-Offline.html?inspect')
    await p.waitForFunction(() => window.sim, null, { polling: 150, timeout: 60000 })
    console.log(
      'offline',
      await p.evaluate(() => {
        sim.renderer.setSize(480, 270, false)
        let results = []
        for (let k of ['train', 'plane', 'car', 'bus']) {
          sim.vehicle(k)
          sim.step(0.05)
          sim.render(0.05)
          sim.renderer.getContext().finish()
          results.push([sim.s.kind, sim.s.droplets, sim.renderer.getContext().getError()])
        }
        if (results.some((row) => row[2] !== 0)) throw Error('WebGL error after switching')
        return results
      }),
    )
    console.log('errors', errs)
    assert.equal(errs.length, 0)
  } finally {
    await b.close()
    srv.close()
  }
})()
