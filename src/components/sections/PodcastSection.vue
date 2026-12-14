<script setup>
import { ref } from 'vue'
import { podcast } from '../../data/portfolio'
import { MOTION, MOTION_DESKTOP, useSectionAnimation } from '../../composables/gsapSetup'
import { igniteOnEnter } from '../../composables/neon'
import { clipReveal, parallax, revealChars } from '../../composables/motion'
import SplitText from '../ui/SplitText.vue'
import RunningHeader from '../ui/RunningHeader.vue'

const root = ref(null)
const headingId = `${podcast.id}-title`
const [large, small] = podcast.images

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    igniteOnEnter(root.value.querySelector('[data-onair]'), {
      trigger: root.value,
      start: 'top 60%',
      delay: 0.4,
    })

    revealChars(root.value.querySelector(`#${headingId}`))
    const [first, second] = root.value.querySelectorAll('[data-collage]')
    clipReveal(first)
    clipReveal(second, { start: 'top 90%' }).delay(0.25)
  })

  mm.add(MOTION_DESKTOP, () => {
    const [first, second] = root.value.querySelectorAll('[data-collage]')
    const trigger = first.parentElement
    parallax(first, -8, { trigger })
    parallax(second, 12, { trigger })
  })
})
</script>

<template>
  <section
    :id="podcast.id"
    ref="root"
    :aria-labelledby="headingId"
    class="overflow-x-clip bg-night px-5 py-20 text-fg md:px-10 md:py-28"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-12 md:gap-16">
      <RunningHeader section="Podcast" />

      <div class="grid items-start gap-14 md:grid-cols-[5fr_6fr] md:gap-12">
        <div class="flex min-w-0 flex-col gap-6">
          <span
            data-onair
            class="neon neon-frame inline-flex w-fit items-center rounded-lg px-4 py-1.5 text-lg"
          >
            En direct
          </span>
          <p class="bracket text-sm font-bold">{{ podcast.side }}</p>
          <SplitText
            :id="headingId"
            as="h2"
            class="display text-[clamp(2.75rem,7vw,6.5rem)]"
            :text="podcast.title"
          />
          <p class="max-w-[52ch] text-base leading-relaxed text-chrome">{{ podcast.body }}</p>
        </div>

        <div class="relative pb-16 md:pb-24">
          <div data-collage class="w-[85%] overflow-hidden">
            <img
              :src="large.src"
              :alt="large.alt"
              :width="large.width"
              :height="large.height"
              loading="lazy"
              decoding="async"
              class="block h-auto w-full"
            />
          </div>
          <div
            data-collage
            class="absolute right-0 bottom-0 w-[55%] overflow-hidden border-4 border-night"
          >
            <img
              :src="small.src"
              :alt="small.alt"
              :width="small.width"
              :height="small.height"
              loading="lazy"
              decoding="async"
              class="block h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
