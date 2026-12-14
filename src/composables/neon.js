import { gsap, ScrollTrigger } from './gsapSetup'

// Neon tube ignition: irregular on/off steps of the `--lit` CSS variable, then steady.
// Only call it inside a `mm.add(MOTION, ...)` block so reduced motion keeps the lit default.
export function ignite(target, { delay = 0, paused = false } = {}) {
  return gsap
    .timeline({ delay, paused })
    .set(target, { '--lit': 0 })
    .to(target, { '--lit': 0.7, duration: 0.05 })
    .to(target, { '--lit': 0.05, duration: 0.07 })
    .to(target, { '--lit': 0.9, duration: 0.04 }, '+=0.12')
    .to(target, { '--lit': 0.2, duration: 0.05 }, '+=0.05')
    .to(target, { '--lit': 1, duration: 0.35, ease: 'power2.out' }, '+=0.1')
}

// Switch a neon element on the first time it enters the viewport.
export function igniteOnEnter(target, { trigger = target, start = 'top 80%', delay = 0 } = {}) {
  gsap.set(target, { '--lit': 0 })
  const tl = ignite(target, { delay, paused: true })
  // Play once on enter. (No `once: true`: a once-trigger already passed when created kills
  // itself during ScrollTrigger.refresh and crashed matchMedia rebuilds on resize.)
  return ScrollTrigger.create({
    trigger,
    start,
    animation: tl,
    toggleActions: 'play none none none',
  })
}
