<script setup>
import { ref } from 'vue'
import { photography } from '../../data/portfolio'
import { gsap, MOTION, MOTION_DESKTOP, useSectionAnimation } from '../../composables/gsapSetup'
import { clipReveal, parallax, revealChars, staggerIn } from '../../composables/motion'
import SplitText from '../ui/SplitText.vue'
import RunningHeader from '../ui/RunningHeader.vue'
import PhotoLightbox from '../photo/PhotoLightbox.vue'

const root = ref(null)
const lightbox = ref(null)
const headingId = `${photography.id}-title`

// Editorial collage (md+, 12-col grid): column span/start and vertical offset per photo.
// On mobile the 2-column grid is staggered by shifting every even item down.
const layout = [
  'md:col-span-5 md:col-start-1',
  'md:col-span-3 md:col-start-7 md:mt-24',
  'md:col-span-3 md:col-start-10',
  'md:col-span-3 md:col-start-2 md:mt-8',
  'md:col-span-5 md:col-start-5 md:mt-28',
  'md:col-span-3 md:col-start-10 md:mt-6',
]

function openPhoto(i, event) {
  lightbox.value?.open(i, event.currentTarget)
}

// Per-photo parallax speeds (yPercent), varied so the collage drifts out of sync.
const speeds = [-12, 8, -6, 14, -10, 6]

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    const el = root.value
    const title = el.querySelector('[data-photo-title]')
    revealChars(title)
    gsap.from(el.querySelector('[data-photo-script]'), {
      opacity: 0,
      x: 40,
      y: 16,
      duration: 1,
      delay: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: title, start: 'top 85%', toggleActions: 'play none none none' },
    })
    staggerIn(el.querySelectorAll('[data-photo-intro] > *'), {
      trigger: el.querySelector('[data-photo-intro]'),
    })

    el.querySelectorAll('[data-photo-item]').forEach((item) => {
      clipReveal(item.querySelector('[data-photo-frame]'), { start: 'top 90%' })
      staggerIn(item.querySelector('[data-photo-caption]'), {
        trigger: item,
        start: 'top 90%',
        y: 14,
      })
    })
  })

  mm.add(MOTION_DESKTOP, () => {
    root.value.querySelectorAll('[data-photo-item]').forEach((item, i) => {
      parallax(item, speeds[i % speeds.length])
    })
  })
})
</script>

<template>
  <section
    :id="photography.id"
    ref="root"
    :aria-labelledby="headingId"
    class="overflow-x-clip bg-paper px-5 py-8 text-ink md:px-10 md:py-10"
  >
    <div class="mx-auto max-w-7xl">
      <RunningHeader section="Photos" />

      <div class="pt-16 pb-20 md:pt-24 md:pb-32">
        <div class="relative">
          <span
            data-photo-script
            class="block pr-[4%] text-right font-script text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] text-ink"
            aria-hidden="true"
            >{{ photography.script }}</span
          >
          <SplitText
            as="h2"
            :id="headingId"
            data-photo-title
            class="display min-w-0 text-[clamp(2.75rem,14vw,12.5rem)] break-words"
            :text="photography.title"
          />
        </div>

        <div
          data-photo-intro
          class="mt-16 flex max-w-[56ch] flex-col items-start gap-4 md:mt-24 md:ml-[8%]"
        >
          <p class="bracket text-sm tracking-[0.06em] uppercase">{{ photography.label }}</p>
          <p class="text-lg leading-relaxed">{{ photography.body }}</p>
          <a
            :href="photography.link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="font-bold underline decoration-ink underline-offset-4"
          >
            {{ photography.link.label }}
          </a>
        </div>

        <ul
          class="mt-16 grid grid-cols-2 items-start gap-x-4 gap-y-8 md:mt-24 md:grid-cols-12 md:gap-x-6 md:gap-y-12"
        >
          <li
            v-for="(photo, i) in photography.photos"
            :key="photo.src"
            data-photo-item
            :class="[layout[i], i % 2 === 1 ? 'mt-10 md:mt-0' : '']"
          >
            <button
              v-tilt="5"
              type="button"
              data-photo-frame
              class="group block w-full cursor-zoom-in overflow-hidden"
              :aria-label="`Agrandir la photo : ${photo.alt}`"
              @click="openPhoto(i, $event)"
            >
              <img
                :src="photo.src"
                :alt="photo.alt"
                :width="photo.width"
                :height="photo.height"
                loading="lazy"
                decoding="async"
                class="block h-auto w-full transition-[scale] duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
            <p data-photo-caption class="mt-2 text-sm font-bold" aria-hidden="true">
              {{ String(i + 1).padStart(2, '0') }}
            </p>
          </li>
        </ul>
      </div>
    </div>

    <PhotoLightbox ref="lightbox" :photos="photography.photos" />
  </section>
</template>
