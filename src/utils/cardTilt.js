/**
 * Pointer-based 3D tilt for cards (project + skill grids).
 * Disabled when prefers-reduced-motion is set.
 */
export function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const cards = document.querySelectorAll('.project-card, .skill-card')
  if (!cards.length) return

  const maxDeg = 9
  const zLift = 16

  cards.forEach((card) => {
    let raf = 0
    let curX = 0
    let curY = 0
    let tgtX = 0
    let tgtY = 0

    function tick() {
      raf = 0
      curX += (tgtX - curX) * 0.14
      curY += (tgtY - curY) * 0.14

      const leaving = Math.abs(tgtX) < 0.001 && Math.abs(tgtY) < 0.001
      const settled = leaving && Math.abs(curX) < 0.06 && Math.abs(curY) < 0.06

      if (settled) {
        card.style.transform = ''
        card.classList.remove('is-tilting')
        curX = 0
        curY = 0
        return
      }

      card.style.transform = `perspective(960px) rotateX(${curX}deg) rotateY(${curY}deg) translateZ(${zLift}px)`
      raf = requestAnimationFrame(tick)
    }

    function queue() {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    card.addEventListener('pointerenter', () => {
      card.classList.add('is-tilting')
    })

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5
      tgtX = -py * 2 * maxDeg
      tgtY = px * 2 * maxDeg
      queue()
    })

    card.addEventListener('pointerleave', () => {
      tgtX = 0
      tgtY = 0
      queue()
    })
  })
}
