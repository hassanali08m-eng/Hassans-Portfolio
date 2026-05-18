import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initCardTilt } from '../utils/cardTilt.js'

gsap.registerPlugin(ScrollTrigger)

export function initPortfolioUI() {
  const yearEl = document.getElementById('year')
  if (yearEl) yearEl.textContent = String(new Date().getFullYear())

  const header = document.querySelector('.site-header')
  const navLinks = document.querySelectorAll('[data-nav]')

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href')
      if (href?.startsWith('#')) {
        e.preventDefault()
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) {
    return
  }

  const ease = 'power3.out'

  gsap.from('#hero .reveal', {
    opacity: 0,
    y: 44,
    duration: 1.05,
    stagger: 0.065,
    ease,
    delay: 0.12,
  })

  gsap.utils.toArray('section:not(#hero)').forEach((section) => {
    const reveals = section.querySelectorAll('.reveal')
    if (!reveals.length) return
    gsap.from(reveals, {
      opacity: 0,
      y: 36,
      duration: 0.95,
      ease,
      stagger: 0.055,
      scrollTrigger: {
        trigger: section,
        start: 'top 84%',
        toggleActions: 'play none none none',
      },
    })
  })

  const setHeaderShadow = () => {
    if (!header) return
    const y = window.scrollY || document.documentElement.scrollTop
    header.style.boxShadow = y > 28 ? '0 14px 48px rgba(0, 0, 0, 0.45)' : 'none'
  }
  window.addEventListener('scroll', setHeaderShadow, { passive: true })
  setHeaderShadow()

  let resizeTimer
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 120)
    },
    { passive: true },
  )

  initCardTilt()
}
