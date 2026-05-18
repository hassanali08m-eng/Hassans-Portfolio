import './styles/main.css'
import { createWaveBackground } from './components/WaveBackground.js'
import { initPortfolioUI } from './components/PortfolioUI.js'

const canvas = document.querySelector('#wave-canvas')
const app = createWaveBackground(canvas)
app.resize()

initPortfolioUI()

function frame() {
  app.tick()
  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)

window.addEventListener('resize', () => app.resize(), { passive: true })
