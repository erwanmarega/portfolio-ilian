import { onBeforeUnmount, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const MOTION = '(prefers-reduced-motion: no-preference)'
export const MOTION_DESKTOP = '(prefers-reduced-motion: no-preference) and (min-width: 768px)'

export function useSectionAnimation(rootRef, build) {
  let ctx = null
  let mm = null

  onMounted(() => {
    ctx = gsap.context(() => {
      mm = gsap.matchMedia()
      build(mm)
    }, rootRef.value)
  })

  onBeforeUnmount(() => {
    mm?.revert()
    ctx?.revert()
    mm = null
    ctx = null
  })
}

export { gsap, ScrollTrigger }
