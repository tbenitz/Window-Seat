const { chromium } = require('playwright'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
    args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage', '--disable-gpu-sandbox'],
    headless: true,
  })
  try {
    const p = await b.newPage({ viewport: { width: 900, height: 550 } })
    p.on('console', (m) => {
      if (m.type() !== 'warning') console.log('CONSOLE', m.text().slice(0, 1700))
    })
    p.on('pageerror', (e) => console.log('ERROR', e.message, e.stack))
    await p.addInitScript(() => {
      window.requestAnimationFrame = () => 0
    })
    await p.goto((process.env.URL || 'file://' + process.cwd() + '/index.html') + '?inspect')
    await p.waitForFunction(() => window.sim, null, { timeout: 60000, polling: 100 })
    console.log('loaded')
    await p.evaluate(() => {
      sim.renderer.setSize(260, 146, false)
      sim.s.adaptive = false
      sim.s.quality = 0
    })
    await p.keyboard.press('v')
    await p.evaluate(() => {
      if (document.querySelector('#panel').hidden) throw Error('panel')
      document.querySelector('[data-act="kind:car"]').click()
      document.querySelector('[data-act="model:4"]').click()
    })
    await p.keyboard.press('b')
    await p.evaluate(() => document.querySelector('[data-act="seat:left"]').click())
    await p.keyboard.press('Escape')
    await p.keyboard.press('l')
    await p.keyboard.press('t')
    console.log(
      await p.evaluate(() => {
        const { ui, s, lib } = sim
        ui.run('save')
        ui.run('favorite')
        ui.run('climatesave')
        ui.run('viewSave')
        return {
          kind: s.kind,
          seat: s.seat,
          model: s.model,
          delay: s.thunderDelay,
          active: sim.audio.active,
          db: lib.saves.length,
        }
      }),
    )
    await p.waitForTimeout(300)
    await p.reload()
    await p.waitForFunction(() => window.sim, null, { timeout: 60000, polling: 100 })
    console.log(
      'reloaded',
      await p.evaluate(() => [sim.lib.saves.length, sim.lib.saves[0].data.kind, sim.lib.saves[0].data.seat]),
    )
    await p.evaluate(() => {
      const { s, ui, lib, step, vehicle, renderer, render } = sim
      ui.run('load:saves:0')
      if (s.kind !== 'car' || s.model !== 4 || s.seat !== 'left') throw Error('save failed')
      vehicle('plane', 0, 'Gate')
      const phases = new Set()
      for (let i = 0; i < 4200; i++) {
        step(0.1)
        phases.add(s.phase)
        if (!Number.isFinite(s.altitude)) throw Error('phase')
      }
      console.log('flight', phases.size, [...phases])
      if (phases.size < 20) throw Error('flight phases')
      s.quality = 0
      s.adaptive = false
      renderer.setSize(256, 144, false)
    })
    for (let n = 0; n < 3; n++)
      for (let k of ['train', 'bus', 'car', 'plane']) {
        console.log(
          'switch',
          n,
          k,
          await p.evaluate(
            ([k, n]) => {
              const { vehicle, s, step, render, renderer } = sim
              vehicle(k, 0)
              step(0.01)
              render()
              const gl = renderer.getContext()
              gl.finish()
              return [
                s.kind,
                s.altitude,
                renderer.info.memory.textures,
                renderer.info.memory.geometries,
                gl.getError(),
              ]
            },
            [k, n],
          ),
        )
      }
    console.log(
      'long run',
      await p.evaluate(() => {
        const { s, renderer, vehicle, render, step } = sim
        vehicle('train', 0)
        s.speed = 21
        s.lightning = false
        s.stops = 'Scheduled'
        s.seed = 5280
        s.distance = 0
        s.routeClock = 0
        s.elapsed = 0
        s.routeIdx = 0
        let segments = new Set(),
          stops = 0,
          after = 0
        for (let i = 0; i < 144000; i++) {
          step(0.1)
          segments.add(s.region)
          if (!Number.isFinite(s.distance) || !Number.isFinite(s.hour)) throw Error('distance/time')
          if (s.dwellRemaining > 0 && after <= 0) stops++
          after = s.dwellRemaining
          if (i % 12000 === 0) render()
        }
        render()
        return {
          time: s.elapsed,
          meters: s.distance,
          regions: segments.size,
          stops,
          chunks: s.chunks,
          mem: renderer.info.memory,
        }
      }),
    )
  } finally {
    await b.close()
  }
})()
