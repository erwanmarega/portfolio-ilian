<script setup>
import { ref } from 'vue'
import { about, profile } from '../../data/portfolio'
import { gsap, MOTION, MOTION_DESKTOP, useSectionAnimation } from '../../composables/gsapSetup'
import { igniteOnEnter } from '../../composables/neon'
import { clipReveal, parallax, revealChars, staggerIn } from '../../composables/motion'
import SplitText from '../ui/SplitText.vue'
import RunningHeader from '../ui/RunningHeader.vue'

const root = ref(null)
const headingId = `${about.id}-title`

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    const script = root.value.querySelector('[data-script]')
    igniteOnEnter(script, { trigger: root.value, start: 'top 50%' })

    const heading = root.value.querySelector(`#${headingId}`)
    revealChars(heading, { start: 'top 85%' })
    gsap.from(root.value.querySelector('[data-lead]'), {
      opacity: 0,
      y: 20,
      duration: 0.9,
      ease: 'power3.out',
      delay: 0.3,
      scrollTrigger: { trigger: heading, start: 'top 85%', toggleActions: 'play none none none' },
    })
    clipReveal(root.value.querySelector('[data-portrait]'))
    staggerIn(root.value.querySelectorAll('[data-block]'), {
      trigger: root.value.querySelector('[data-blocks]'),
      start: 'top 85%',
    })
  })

  mm.add(MOTION_DESKTOP, () => {
    const portrait = root.value.querySelector('[data-portrait]')
    parallax(portrait, -6, { trigger: portrait.parentElement })
  })
})
</script>

<template>
  <section
    :id="about.id"
    ref="root"
    :aria-labelledby="headingId"
    class="relative overflow-x-clip bg-night px-5 py-20 text-fg md:px-10 md:py-28"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-12 md:gap-16">
      <RunningHeader section="À propos" />

      <div class="min-w-0">
        <SplitText
          :id="headingId"
          as="h2"
          class="display text-[clamp(3.5rem,13vw,11rem)]"
          :text="about.heading"
        />
        <p data-lead class="mt-6 max-w-[28ch] text-xl leading-snug font-bold md:text-2xl">
          {{ about.title }}
        </p>
      </div>

      <div class="grid gap-12 md:grid-cols-[5fr_7fr] md:gap-16">
        <div data-portrait class="aspect-[3/4] w-full overflow-hidden">
          <img
            :src="profile.portrait.src"
            :width="profile.portrait.width"
            :height="profile.portrait.height"
            :alt="profile.portrait.alt"
            loading="lazy"
            decoding="async"
            class="block h-full w-full object-cover"
          />
        </div>
        <div data-blocks class="grid min-w-0 content-start gap-x-10 gap-y-10 sm:grid-cols-2">
          <div
            v-for="(paragraph, i) in about.paragraphs"
            :key="paragraph"
            data-block
            class="flex flex-col gap-3"
          >
            <p class="bracket text-sm font-bold">{{ about.labels[i] }}</p>
            <p class="text-base leading-relaxed text-chrome">{{ paragraph }}</p>
          </div>
        </div>
      </div>
    </div>

    <span
      data-script
      aria-hidden="true"
      class="neon-script pointer-events-none absolute right-2 bottom-4 font-script text-[clamp(5rem,16vw,11rem)] leading-none md:right-10"
    >
      {{ about.script }}
    </span>
  </section>
</template>
