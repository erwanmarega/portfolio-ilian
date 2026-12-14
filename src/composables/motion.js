import { gsap } from './gsapSetup'

// Shared scroll animations (patterns from portfolio-mams). Call them only inside a
// `mm.add(MOTION, ...)` block of useSectionAnimation: with reduced motion nothing runs
// and the content stays in its final, visible state.
// Triggers play once via toggleActions 'play none none none' rather than `once: true`:
// a once-trigger already passed at creation kills itself during ScrollTrigger.refresh,
// which crashed GSAP ("reading 'end'") when matchMedia rebuilt animations on resize.

// Characters of a <SplitText> rise out of their word masks, once, when it enters.
export function revealChars(root, { trigger = root, start = 'top 85%', delay = 0 } = {}) {
  const chars = root.querySelectorAll('[data-char]')
  if (!chars.length) return null
  return gsap.from(chars, {
    yPercent: 110,
    duration: 0.9,
    ease: 'power4.out',
    stagger: 0.03,
    delay,
    scrollTrigger: { trigger, start, toggleActions: 'play none none none' },
  })
}

// Image (or any block) uncovered like a print being pulled up, with a slight zoom-out.
// `el` should be the overflow-hidden frame; `inner` (optional) the image to scale.
export function clipReveal(el, { inner = el.querySelector('img, video'), start = 'top 85%' } = {}) {
  const tl = gsap.timeline({
    scrollTrigger: { trigger: el, start, toggleActions: 'play none none none' },
  })
  tl.fromTo(
    el,
    { clipPath: 'inset(100% 0% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out' },
  )
  if (inner && inner !== el) {
    tl.fromTo(inner, { scale: 1.15 }, { scale: 1, duration: 1.4, ease: 'expo.out' }, 0)
  }
  tl.set(el, { clearProps: 'clipPath' })
  return tl
}

// Scrubbed vertical drift while the element crosses the viewport. speed in yPercent.
export function parallax(el, speed = -10, { trigger = el } = {}) {
  return gsap.fromTo(
    el,
    { yPercent: -speed / 2 },
    {
      yPercent: speed / 2,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  )
}

// Children fade and rise one after another, once.
export function staggerIn(targets, { trigger, start = 'top 85%', y = 30, stagger = 0.12 } = {}) {
  return gsap.from(targets, {
    y,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger,
    scrollTrigger: { trigger, start, toggleActions: 'play none none none' },
  })
}
