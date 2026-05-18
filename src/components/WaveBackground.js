/**
 * Canvas line-wave background (React Bits–style flowing curves).
 */
export function createWaveBackground(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return { tick: () => {}, resize: () => {}, dispose: () => {} }
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let w = 0
  let h = 0
  let dpr = 1
  let mx = 0
  let my = 0
  let tmx = 0
  let tmy = 0
  let time = 0

  /** @type {Array<{ y: number; a: number; k1: number; k2: number; k3: number; spd: number; alpha: number; lw: number; hue: string }>} */
  const waves = [
    { y: 0.18, a: 0.038, k1: 0.0038, k2: 0.0019, k3: 0.0065, spd: 0.9, alpha: 0.14, lw: 1, hue: '200' },
    { y: 0.3, a: 0.048, k1: 0.0045, k2: 0.0024, k3: 0.005, spd: 1.1, alpha: 0.2, lw: 1.1, hue: '220' },
    { y: 0.42, a: 0.055, k1: 0.0052, k2: 0.0028, k3: 0.0042, spd: 0.85, alpha: 0.22, lw: 1.15, hue: '235' },
    { y: 0.52, a: 0.05, k1: 0.004, k2: 0.0035, k3: 0.0055, spd: 1.25, alpha: 0.18, lw: 1, hue: '250' },
    { y: 0.64, a: 0.058, k1: 0.0048, k2: 0.0022, k3: 0.0048, spd: 1.0, alpha: 0.2, lw: 1.2, hue: '265' },
    { y: 0.76, a: 0.045, k1: 0.0035, k2: 0.003, k3: 0.0038, spd: 0.75, alpha: 0.16, lw: 1, hue: '280' },
    { y: 0.88, a: 0.04, k1: 0.003, k2: 0.0016, k3: 0.006, spd: 0.95, alpha: 0.12, lw: 0.95, hue: '210' },
  ]

  function onPointerMove(e) {
    if (w < 1 || h < 1) return
    tmx = (e.clientX / w - 0.5) * 2
    tmy = (e.clientY / h - 0.5) * 2
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function tick() {
    if (w < 1 || h < 1) return

    mx += (tmx * 36 - mx) * 0.06
    my += (tmy * 28 - my) * 0.06

    if (!reduceMotion) time += 0.014

    ctx.clearRect(0, 0, w, h)

    const parallaxX = mx * 0.4
    const parallaxY = my * 0.35

    for (const line of waves) {
      const baseY = h * line.y + parallaxY * (1 + line.y * 0.4)
      const amp = h * line.a

      ctx.beginPath()
      const step = Math.max(2, Math.floor(w / 280))
      for (let x = 0; x <= w; x += step) {
        const nx = x / w
        const p = time * line.spd
        const w1 = Math.sin(x * line.k1 + p * 1.7 + line.y * 8)
        const w2 = Math.sin(x * line.k2 - p * 1.2 + line.y * 5)
        const w3 = Math.sin(x * line.k3 + p * 0.9 + parallaxX * 0.02)
        const y =
          baseY +
          amp * (w1 * 0.55 + w2 * 0.35 + w3 * 0.15) +
          parallaxX * 0.15 * (1 - nx * 0.3)

        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.strokeStyle = `hsla(${line.hue}, 85%, 72%, ${line.alpha})`
      ctx.lineWidth = line.lw
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      ctx.shadowColor = `hsla(${line.hue}, 90%, 65%, ${line.alpha * 0.85})`
      ctx.shadowBlur = 12
      ctx.stroke()
      ctx.shadowBlur = 0
    }
  }

  function dispose() {
    window.removeEventListener('pointermove', onPointerMove)
  }

  return { tick, resize, dispose }
}
