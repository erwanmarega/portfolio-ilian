import { gsap } from '../composables/gsapSetup'
import { trackHover, watchPointerEnabled } from '../composables/pointer'

const cleanups = new WeakMap()

function setup(el, binding) {
  const max = binding.value ?? 6
  const host = el.parentElement
  const restorePosition = getComputedStyle(el).position === 'static'
  const s = { rx: 0, ry: 0, gx: 50, gy: 50, o: 0 }

  const glare = document.createElement('span')
  glare.setAttribute('aria-hidden', 'true')
  glare.style.cssText =
    'position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light'

  if (restorePosition) el.style.position = 'relative'
  if (host) host.style.perspective = '900px'
  el.appendChild(glare)

  function write() {
    const angle = Math.hypot(s.rx, s.ry)
    el.style.rotate = angle < 0.01 ? '' : `${s.rx} ${s.ry} 0 ${angle}deg`
    glare.style.background = `radial-gradient(circle at ${s.gx}% ${s.gy}%, rgb(255 255 255 / 0.9), transparent 60%)`
    glare.style.opacity = s.o
  }

  const stop = trackHover(el, {
    onMove(x, y, rect) {
      const nx = gsap.utils.clamp(-1, 1, ((x - rect.left) / rect.width) * 2 - 1)
      const ny = gsap.utils.clamp(-1, 1, ((y - rect.top) / rect.height) * 2 - 1)
      gsap.to(s, {
        rx: -ny * max,
        ry: nx * max,
        gx: (nx + 1) * 50,
        gy: (ny + 1) * 50,
        o: 0.35,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: write,
      })
    },
    onLeave() {
      gsap.to(s, {
        rx: 0,
        ry: 0,
        o: 0,
        duration: 0.7,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: write,
        onComplete: () => {
          el.style.rotate = ''
        },
      })
    },
  })

  return () => {
    stop()
    gsap.killTweensOf(s)
    el.style.rotate = ''
    glare.remove()
    if (restorePosition) el.style.position = ''
    if (host) host.style.perspective = ''
  }
}

export default {
  mounted(el, binding) {
    let teardown = null
    const unwatch = watchPointerEnabled((enabled) => {
      teardown?.()
      teardown = enabled ? setup(el, binding) : null
    })
    cleanups.set(el, () => {
      unwatch()
      teardown?.()
    })
  },
  unmounted(el) {
    cleanups.get(el)?.()
    cleanups.delete(el)
  },
}
