// All specimens are drawn from seeds. The sheets contain translucent branch
// clusters. In the scene they meet at skewed angles around a tapered trunk.
import * as T from 'three'
export function leaves() {
  const canvas = document.createElement('canvas'),
    g = canvas.getContext('2d')
  canvas.width = 1536
  canvas.height = 1024
  let seed = 431
  function r() {
    return (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  }
  function stroke(x, y, u, v, w, c) {
    g.strokeStyle = c
    g.lineWidth = w
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(u, v)
    g.stroke()
  }
  const gray = (n) => 'rgb(' + ~~n + ',' + ~~n + ',' + ~~n + ')'
  function stem(h, thickness, light = 86, lean = 0) {
    for (let j = 0; j < 20; j++) {
      let t = j / 20,
        k = 1 - t
      stroke(
        192 + t * lean,
        506 - h * t,
        192 + (t + 0.05) * lean,
        506 - h * (t + 0.05),
        thickness * k,
        gray(light + r() * 15),
      )
      stroke(
        192 + t * lean + thickness * k * 0.23,
        506 - h * t,
        192 + (t + 0.05) * lean + thickness * k * 0.23,
        506 - h * (t + 0.05),
        thickness * k * 0.21,
        gray(light * 1.5 + r() * 22),
      )
    }
  }
  for (let i = 0; i < 8; i++) {
    g.save()
    g.translate((i % 4) * 384, Math.floor(i / 4) * 512)
    g.beginPath()
    g.rect(2, 2, 380, 508)
    g.clip()
    if (i < 2) {
      stem(495, i ? 8 : 12)
      for (let a = 0; a < 115; a++) {
        const p = (a + r() * 0.68) / 117,
          y = 445 - p * 416 - (i ? 48 * (1 - p) : 0),
          t = a * 2.39 + r() * 0.7
        const length = Math.pow(1 - p, 0.7) * (95 + r() * 96) + 6,
          dx = Math.cos(t) * length,
          dy = length * (0.26 + 0.2 * Math.sin(t) + r() * 0.2)
        const b = 90 + 56 * p + 25 * r() + Math.sin(t) * 14,
          lean = (r() - 0.5) * 12
        stroke(192 + lean, y, 192 + dx, y + dy - 8, Math.max(0.7, length * 0.015), gray(b * 0.6))
        for (let j = 0; j < length * 0.24 + 4; j++) {
          const f = r(),
            x = 192 + dx * f + lean,
            h = y + dy * f * f - 7 * f,
            k = length * 0.16 * (1 - f * 0.52) + 7
          const X = x + (r() - 0.46) * k * 2,
            Y = h + k * (r() * 1.9 - 0.78),
            c = b + 65 * r() - 12
          stroke(x, h, X, Y, 1.6 + r(), gray(c))
          for (let n = 0; n < 9; n++) {
            const m = r(),
              xx = x + (X - x) * m,
              yy = h + (Y - h) * m
            stroke(xx, yy, xx + (r() - 0.5) * 10, yy + 9 * r() - 6, 1.1 + r(), gray(c + r() * 54))
          }
        }
      }
    } else if (i === 2 || i === 3 || i === 7) {
      const isAspen = i === 3
      if (i !== 7) stem(467, isAspen ? 9 : 18, isAspen ? 177 : 69)
      for (let a = 0; a < 108; a++) {
        const phi = a * 2.399,
          rr = Math.sqrt(r()),
          w = rr * Math.cos(phi),
          h = rr * Math.sin(phi),
          x = 192 + w * (isAspen ? 117 : 143),
          y = (i === 7 ? 310 : 201) + h * 151
        if (i !== 7) stroke(192, Math.min(413, y + 81 + r() * 95), x, y, 1.2 + r() * 2.7, gray(92))
        const k = 20 + r() * 32,
          c = 131 + 38 * r() - h * 27 + 16 * w
        for (let j = 0; j < 146; j++) {
          const t = 6.283 * r(),
            d = Math.sqrt(r()),
            X = x + Math.cos(t) * k * d,
            Y = y + Math.sin(t) * k * d * 0.78
          g.fillStyle = gray(c + 48 * r() + 0.6 * (y - Y) + 24 * d)
          g.fillRect(X, Y, 2 + 6 * r(), 3 + r() * 6)
        }
      }
      if (i === 7) {
        for (let a = 0; a < 300; a++) {
          const x = 16 + 348 * r()
          stroke(x, 501, x + r() * 54 - 27, 435 - r() * 50, r() * 5 + 1, gray(90 + 125 * r()))
        }
      }
    } else if (i === 4) {
      stem(370, 18, 112, 6)
      for (let j = 0; j < 20; j++) {
        const phi = j * 2.4,
          len = 110 + 80 * r(),
          dx = Math.cos(phi) * len,
          dy = 65 * Math.sin(phi) + 35 * r(),
          height = 50 + r() * 71
        for (let m = 0; m < 110; m++) {
          const t = m / 110,
            x = 198 + dx * t,
            y = 139 + dy * t - 4 * height * t * (1 - t)
          stroke(x, y, x + dx * 0.01, y + dy * 0.01 - 0.04 * height * (1 - 2 * t), 3, gray(150))
          const k = Math.sqrt(t * (1 - t)) * (29 + 56 * r())
          stroke(
            x,
            y,
            x + (r() - 0.5) * k + 0.09 * dx,
            y + k,
            1.5 + r(),
            gray(134 + r() * 103 + 0.28 * (124 - y)),
          )
        }
      }
    } else if (i === 5) {
      g.lineCap = 'round'
      for (let j = 0; j < 3; j++) {
        const x = [192, 109, 273][j],
          y = [53, 166, 120][j],
          bottom = j ? 331 + 29 * r() : 507
        if (j) stroke(x, bottom, 192, bottom, 39, gray(142))
        stroke(x, y, x, bottom, 43, gray(145))
        for (let n = -16; n <= 16; n += 4) stroke(x + n, y, x + n, bottom, 3, gray(145 + n * 2 + 40 * r()))
      }
      g.lineCap = 'butt'
    } else {
      for (let j = 0; j < 440; j++) {
        const x = 33 + 317 * r()
        stroke(x, 508, x + (r() - 0.46) * 91, 88 + Math.sqrt(r()) * 358, 1 + r() * 5, gray(88 + 161 * r()))
      }
    }
    g.restore()
  }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return texture
}
