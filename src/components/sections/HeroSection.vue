<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { coverGrid, profile } from '../../data/portfolio'
import { gsap, MOTION, MOTION_DESKTOP, useSectionAnimation } from '../../composables/gsapSetup'
import { onPointerMove, watchPointerEnabled } from '../../composables/pointer'
import { useSmoothScroll } from '../../composables/useSmoothScroll'
import RunningHeader from '../ui/RunningHeader.vue'

const { scrollTo } = useSmoothScroll()

const root = ref(null)

// Mouse parallax depth of each mosaic photo, in % of the tile (column by column).
// Images are scaled 1.15 inside their tile, so up to ±7% never shows the tile edge.
const DEPTHS = [5, -4, 6, -5, 3, -6, 4, -5, 6]

function startParallax() {
  const items = Array.from(root.value.querySelectorAll('[data-depth]'), (el) => ({
    el,
    depth: Number(el.dataset.depth),
  }))
  const target = { x: 0, y: 0 }
  const current = { x: 0, y: 0 }
  let inView = false
  let stopMove = null
  let frame = 0

  function render() {
    current.x += (target.x - current.x) * 0.08
    current.y += (target.y - current.y) * 0.08
    const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001
    if (settled) {
      current.x = target.x
      current.y = target.y
    }
    items.forEach(({ el, depth }) => {
      el.style.translate = `${current.x * depth}% ${current.y * depth}%`
    })
    frame = settled ? 0 : requestAnimationFrame(render)
  }

  function move(event) {
    target.x = (event.clientX / window.innerWidth) * 2 - 1
    target.y = (event.clientY / window.innerHeight) * 2 - 1
    if (!frame) frame = requestAnimationFrame(render)
  }

  // Only listen to the pointer while the cover is on screen.
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting === inView) return
    inView = entry.isIntersecting
    if (inView) stopMove = onPointerMove(move)
    else {
      stopMove?.()
      stopMove = null
    }
  })
  observer.observe(root.value)

  return () => {
    observer.disconnect()
    stopMove?.()
    cancelAnimationFrame(frame)
    items.forEach(({ el }) => {
      el.style.translate = ''
    })
  }
}

let unwatch = null
let stopParallax = null

onMounted(() => {
  unwatch = watchPointerEnabled((enabled) => {
    stopParallax?.()
    stopParallax = enabled ? startParallax() : null
  })
})

onBeforeUnmount(() => {
  unwatch?.()
  stopParallax?.()
})

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.from(root.value.querySelectorAll('[data-line]'), {
      yPercent: 100,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.08,
      delay: 0.1,
    })

    // Mosaic tiles uncovered one by one in random order, each with a slight zoom-out.
    const tiles = root.value.querySelectorAll('[data-tile]')
    gsap.fromTo(
      tiles,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.1,
        ease: 'expo.out',
        stagger: { each: 0.08, from: 'random' },
        clearProps: 'clipPath',
      },
    )
    gsap.from(root.value.querySelectorAll('[data-tile] img'), {
      scale: 1.25,
      duration: 1.5,
      ease: 'expo.out',
      stagger: { each: 0.08, from: 'random' },
    })

    // Signature and bottom blocks follow the title.
    gsap.from(root.value.querySelector('#hero-title'), {
      opacity: 0,
      x: -24,
      duration: 1,
      ease: 'power3.out',
      delay: 0.7,
    })
    gsap.from(root.value.querySelectorAll('[data-bottom]'), {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12,
      delay: 0.9,
    })
  })

  // Subtle parallax between the two halves while the cover scrolls away.
  mm.add(MOTION_DESKTOP, () => {
    const scrollTrigger = { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
    // Mosaic columns drift in opposite directions (outer columns down, middle one up).
    root.value.querySelectorAll('[data-column]').forEach((column, i) => {
      const dir = i === 1 ? -1 : 1
      gsap.fromTo(
        column,
        { yPercent: -3 * dir },
        { yPercent: 3 * dir, ease: 'none', scrollTrigger },
      )
    })
    gsap.to(root.value.querySelector('[data-title-block]'), {
      yPercent: -10,
      ease: 'none',
      scrollTrigger,
    })
  })
})
</script>

<template>
  <section
    ref="root"
    class="grid min-h-svh grid-cols-1 overflow-x-clip md:grid-cols-2"
    aria-labelledby="hero-title"
  >
    <!-- 3x3 photo mosaic. Decorative here (every photo is shown again further down). -->
    <figure
      class="relative m-0 h-[60svh] min-w-0 overflow-hidden bg-night md:sticky md:top-0 md:h-svh md:self-start"
      role="img"
      aria-label="Mosaïque de photos du portfolio"
    >
      <!-- Starts below the fixed header (72px). Columns are 108% tall and offset by 4% so
           the scrubbed drift (±3%) never shows a gap at the top or bottom. -->
      <div class="absolute inset-x-0 top-[72px] bottom-0 grid grid-cols-3 grid-rows-[100%] gap-1.5">
        <div
          v-for="(column, c) in coverGrid"
          :key="c"
          data-column
          class="relative -top-[4%] grid h-[108%] grid-rows-3 gap-1.5"
        >
          <div
            v-for="(tile, r) in column"
            :key="tile.src"
            data-tile
            class="min-h-0 overflow-hidden"
          >
            <img
              :src="tile.src"
              alt=""
              :width="tile.width"
              :height="tile.height"
              :fetchpriority="c === 1 && r === 1 ? 'high' : null"
              decoding="async"
              :data-depth="DEPTHS[c * 3 + r]"
              class="block h-full w-full scale-[1.15] object-cover"
              :style="tile.position ? { objectPosition: tile.position } : null"
            />
          </div>
        </div>
      </div>
    </figure>

    <div
      class="flex min-w-0 flex-col justify-between gap-10 bg-neon px-5 pt-10 pb-10 text-ink md:px-10 md:pt-28 md:pb-12"
    >
      <div class="flex flex-col gap-8">
        <RunningHeader section="Couverture" />

        <div data-title-block class="relative">
          <p
            class="display text-[clamp(3.5rem,18vw,5.5rem)] md:text-[clamp(3rem,9.5vw,8.5rem)]"
            aria-hidden="true"
          >
            <span v-for="line in profile.coverTitle" :key="line" class="block overflow-hidden">
              <span data-line class="block">{{ line }}</span>
            </span>
          </p>
          <h1
            id="hero-title"
            class="mt-3 pl-[6%] font-script text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.1]"
          >
            {{ profile.name }}
          </h1>
        </div>
      </div>

      <div class="flex flex-col gap-8">
        <div class="grid gap-6 sm:grid-cols-2">
          <div data-bottom class="flex flex-col gap-2">
            <p class="bracket text-sm font-bold">{{ profile.name }}</p>
            <p class="max-w-[40ch] text-base leading-relaxed">{{ profile.intro }}</p>
          </div>
          <div data-bottom class="flex flex-col gap-2">
            <p class="bracket text-sm font-bold">Photographe</p>
            <ul class="text-base leading-relaxed">
              <li v-for="role in profile.roles" :key="role">{{ role }}</li>
            </ul>
          </div>
        </div>

        <div data-bottom class="flex flex-wrap gap-3">
          <a
            v-magnetic="0.25"
            href="#photographie"
            class="inline-block border-2 border-ink bg-ink px-6 py-3 text-xs font-bold tracking-[0.12em] text-neon uppercase transition-colors hover:bg-transparent hover:text-ink"
            @click.prevent="scrollTo('#photographie')"
          >
            Voir les photos
          </a>
          <a
            v-magnetic="0.25"
            href="#contact"
            class="inline-block border-2 border-ink px-6 py-3 text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:bg-ink hover:text-neon"
            @click.prevent="scrollTo('#contact')"
          >
            Me contacter
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
