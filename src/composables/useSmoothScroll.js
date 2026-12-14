import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsapSetup'

export const HEADER_OFFSET = 72

let lenis = null
let tick = null
let mm = null

function create() {
  lenis = new Lenis({ autoRaf: false, anchors: false })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
}

function teardown() {
  if (tick) gsap.ticker.remove(tick)
  gsap.ticker.lagSmoothing(500, 33)
  lenis?.destroy()
  lenis = null
  tick = null
}

function init() {
  if (mm) return
  mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    create()
    return teardown
  })
}

function destroy() {
  mm?.revert()
  mm = null
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function resolveTarget(target) {
  if (typeof target !== 'string') return target
  const id = safeDecode(target.startsWith('#') ? target.slice(1) : target)
  return id ? document.getElementById(id) : null
}

function scrollTo(target, { immediate = false } = {}) {
  if (target === 0 || target === 'top') {
    if (lenis) lenis.scrollTo(0, { immediate })
    else window.scrollTo({ top: 0 })
    return
  }
  const el = resolveTarget(target)
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset: -HEADER_OFFSET, immediate, duration: 1.4 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    window.scrollTo({ top, behavior: 'auto' })
  }
}

function stop() {
  if (lenis) lenis.stop()
  else document.documentElement.style.overflow = 'hidden'
}

function start() {
  if (lenis) lenis.start()
  document.documentElement.style.overflow = ''
}

export function useSmoothScroll() {
  return { init, destroy, scrollTo, stop, start }
}
