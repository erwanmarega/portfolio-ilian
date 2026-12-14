import { gsap } from '../composables/gsapSetup'
import { trackHover, watchPointerEnabled } from '../composables/pointer'

const MAX = 12
const clamp = gsap.utils.clamp(-MAX, MAX)
const cleanups = new WeakMap()

function setup(el, binding) {
  const strength = binding.value ?? 0.3
  const area = binding.modifiers.parent ? (el.parentElement ?? el) : el
  const pos = { x: 0, y: 0 }

  function write() {
    el.style.translate = `${pos.x}px ${pos.y}px`
  }

  const stop = trackHover(el, {
    area,
    compensate: () => pos,
    onMove(x, y, rect) {
      gsap.to(pos, {
        x: clamp((x - rect.left - rect.width / 2) * strength),
        y: clamp((y - rect.top - rect.height / 2) * strength),
        duration: 0.4,
        ease: 'power3.out',
        overwrite: true,
        onUpdate: write,
      })
    },
    onLeave() {
      gsap.to(pos, {
        x: 0,
        y: 0,
        duration: 0.9,
        ease: 'elastic.out(1, 0.4)',
        overwrite: true,
        onUpdate: write,
        onComplete: () => {
          el.style.translate = ''
        },
      })
    },
  })

  return () => {
    stop()
    gsap.killTweensOf(pos)
    el.style.translate = ''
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
