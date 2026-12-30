const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME_BIN || undefined,
    args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage', '--disable-gpu-sandbox'],
    headless: true,
  })
  try {
    const p = await b.newPage({ viewport: { width: 640, height: 360 } })
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text())
    })
    p.on('pageerror', (err) => console.log('ERROR', err.message))
    await p.goto('file://' + process.cwd() + '/index.html?inspect')
    await p.waitForFunction(() => window.sim, null, { polling: 150, timeout: 60000 })
    await p.evaluate(() => {
      let { s, ui } = sim
      s.boost = 16
      ui.run('quality:0')
      s.adaptive = false
      s.stats = true
      s.span = 52
      s.stops = 'Frequent'
    })
    await p.keyboard.press('l')
    let start = Date.now()
    for (let i = 0; i < 8; i++) {
      await p.waitForTimeout(14800)
      console.log(
        (Date.now() - start) / 1000,
        await p.evaluate(() => {
          let { s, renderer, stats } = sim
          return [
            s.elapsed,
            s.distance,
            s.region,
            s.chunks,
            s.mergedDrops,
            renderer.info.memory,
            stats.fps,
            renderer.getContext().getError(),
          ]
        }),
      )
    }
  } finally {
    await b.close()
  }
})()
