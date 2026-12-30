import * as T from 'three'

// Original, tileable upholstery and veneer maps. The two layers of fibres
// share a seed between all coaches, including on journeys restored from disk.
const canvasCache = []
export function finishMaps() {
  let n = 8926633
  const random = () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296
  const maps = []
  function canvas(w, h, paint) {
    let c = canvasCache[maps.length]
    if (!c) {
      c = document.createElement('canvas')
      c.width = w
      c.height = h
      paint(c.getContext('2d'), w, h)
      canvasCache[maps.length] = c
    }
    const map = new T.CanvasTexture(c)
    map.colorSpace = T.SRGBColorSpace
    map.wrapS = map.wrapT = T.RepeatWrapping
    map.anisotropy = 4
    maps.push(map)
    return map
  }
  function surface(wood) {
    return canvas(512, 512, (g, w, h) => {
      const bits = g.createImageData(w, h)
      const sine = Math.sin,
        k = (Math.PI * 2) / w
      for (let x = 0; x < w; x++) {
        const d = sine(x * k) * 6 + sine(x * k * 3) * 1.3 + sine(x * k * 11) * 0.35
        for (let y = 0; y < h; y++) {
          let i = 4 * (w * y + x),
            c = 215 + (random() - 0.5) * 26
          if (wood) {
            const f = (y + d + 2 * sine(k * (y * 5 + x * 2)) + 5 * sine(k * y * 6)) * k
            c +=
              12 * sine(43 * f) +
              9 * sine(f * 103) +
              10 * sine(13 * f) -
              36 * Math.pow(0.5 + 0.5 * sine(16 * f), 7)
          } else {
            c += 18 * sine((x + y) * k * 128) + 18 * sine(x * k * 256 + 0.5) - 16 * sine(y * k * 128)
          }
          bits.data[i] = c + 6
          bits.data[i + 1] = c
          bits.data[i + 2] = c - 4
          bits.data[i + 3] = 255
        }
      }
      g.putImageData(bits, 0, 0)
    })
  }
  const wood = surface(true),
    wool = surface(false)
  const shadow = canvas(64, 64, (g, w, h) => {
    const rad = g.createRadialGradient(32, 32, 0, 32, 32, 31)
    rad.addColorStop(0, 'rgba(0,0,0,.95)')
    rad.addColorStop(0.6, 'rgba(0,0,0,.55)')
    rad.addColorStop(1, 'rgba(0,0,0,0)')
    g.fillStyle = rad
    g.fillRect(0, 0, w, h)
  })
  const coffee = canvas(256, 256, (g, w, h) => {
    const rad = g.createRadialGradient(115, 80, 4, 128, 128, 128)
    rad.addColorStop(0, '#572713')
    rad.addColorStop(0.78, '#331505')
    rad.addColorStop(0.95, '#a96734')
    rad.addColorStop(1, '#e2c499')
    g.fillStyle = rad
    g.fillRect(0, 0, w, h)
    for (let i = 0; i < 1100; i++) {
      let a = random() * Math.PI * 2,
        r = 126 - Math.pow(random(), 5) * 22
      g.fillStyle = random() > 0.3 ? '#d3a264' : '#663e1f'
      g.beginPath()
      g.arc(128 + Math.sin(a) * r, 128 + Math.cos(a) * r, random() * 2, 0, 2 * Math.PI)
      g.fill()
    }
    g.strokeStyle = '#efeddd66'
    g.lineWidth = 5
    g.beginPath()
    g.arc(128, 128, 106, 3.4, 4.5)
    g.stroke()
  })
  const display = canvas(512, 256, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, 0, h)
    bg.addColorStop(0, '#034052')
    bg.addColorStop(1, '#0a181e')
    g.fillStyle = bg
    g.fillRect(0, 0, w, h)
    g.font = 'bold 17px sans-serif'
    g.fillStyle = '#ffa96f'
    g.fillText('W I N D O W    S E A T', 28, 36)
    g.fillStyle = '#fcfaf2'
    g.font = '37px Georgia'
    g.fillText('The Continental', 28, 96)
    g.font = '16px sans-serif'
    g.fillStyle = '#becdd3'
    g.fillText('PASSENGER SERVICE', 28, 128)
    g.fillStyle = '#568491'
    g.fillRect(28, 178, 450, 4)
    g.fillStyle = '#ffd492'
    g.fillRect(28, 178, 157, 4)
    for (let i = 0; i < 7; i++) {
      g.beginPath()
      g.arc(29 + 75 * i, 180, i == 2 ? 10 : 5, 0, Math.PI * 2)
      g.fill()
    }
    g.fillText('ORIGIN', 27, 225)
    g.fillText('ARRIVAL', 413, 225)
  })
  const dial = canvas(128, 128, (g, w, h) => {
    g.fillStyle = '#131313'
    g.fillRect(0, 0, w, h)
    g.translate(64, 64)
    g.rotate(-2.4)
    g.fillStyle = '#e3e7ef'
    for (let i = 0; i <= 48; i++) {
      g.fillRect(-0.75, -60, 1.5, i % 4 ? 5 : 12)
      g.rotate(0.1)
    }
    g.rotate(-3.3)
    g.fillStyle = '#f97146'
    g.fillRect(-1, -53, 2, 60)
    g.beginPath()
    g.arc(0, 0, 4, 0, Math.PI * 2)
    g.fill()
  })
  const veil = canvas(96, 96, (g, w, h) => {
    const grad = g.createRadialGradient(48, 48, 0, 48, 48, 47)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.33, 'rgba(255,255,255,.61)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, w, h)
  })
  return {
    wood,
    wool,
    shadow,
    coffee,
    display,
    dial,
    veil,
    dispose() {
      maps.forEach((m) => m.dispose())
    },
  }
}
