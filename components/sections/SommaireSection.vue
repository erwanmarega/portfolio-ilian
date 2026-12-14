<script setup>
import { ref } from 'vue'
import { nav, sommaire } from '../../data/portfolio'
import { gsap, MOTION, useSectionAnimation } from '../../composables/gsapSetup'
import { useSmoothScroll } from '../../composables/useSmoothScroll'
import RunningHeader from '../ui/RunningHeader.vue'

const { scrollTo } = useSmoothScroll()
const headingId = `${sommaire.id}-title`
const root = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    const trigger = {
      trigger: root.value.querySelector('ul'),
      start: 'top 80%',
      toggleActions: 'play none none none',
    }
    const rows = root.value.querySelectorAll('[data-row]')

    // Rows act as masks only while the text rises, so hover shifts are never clipped later.
    gsap.set(rows, { overflow: 'hidden' })
    // GSAP moves the inner span; the link itself only has the CSS hover shift, so a CSS
    // transition never fights the GSAP transform (that made rows lag behind their rules).
    gsap.from(root.value.querySelectorAll('[data-row-inner]'), {
      yPercent: 110,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: trigger,
      onComplete: () => gsap.set(rows, { clearProps: 'overflow' }),
    })
    gsap.from(root.value.querySelectorAll('[data-rule]'), {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: trigger,
    })
  })
})

function go(href) {
  scrollTo(href)
  const el = document.getElementById(href.slice(1))
  if (!el) return
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}
</script>

<template>
  <section
    :id="sommaire.id"
    ref="root"
    :aria-labelledby="headingId"
    class="overflow-x-clip bg-neon px-5 py-20 text-ink md:px-10 md:py-28"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-12 md:gap-16">
      <RunningHeader :section="sommaire.title" />
      <h2 :id="headingId" class="sr-only">{{ sommaire.title }}</h2>

      <nav aria-label="Sommaire">
        <ul class="flex flex-col">
          <li
            v-for="(item, i) in nav"
            :key="item.href"
            data-row
            class="relative border-t-2 border-transparent last:border-b-2"
          >
            <!-- Hairlines are separate bars so they can draw in without scaling the text. -->
            <span data-rule aria-hidden="true" class="absolute inset-x-0 top-0 h-0.5 bg-ink"></span>
            <span
              v-if="i === nav.length - 1"
              data-rule
              aria-hidden="true"
              class="absolute inset-x-0 bottom-0 h-0.5 bg-ink"
            ></span>
            <a
              :href="item.href"
              class="display group block py-2 text-[clamp(3rem,11vw,9rem)] transition-[translate] duration-300 hover:translate-x-3 focus-visible:translate-x-3"
              @click.prevent="go(item.href)"
            >
              <span data-row-inner class="flex items-baseline gap-[0.3em]">
                <span class="min-w-[1.4em] text-[0.4em]">{{ String(i + 2).padStart(2, '0') }}</span>
                <span
                  class="min-w-0 underline-offset-[0.12em] group-hover:underline group-focus-visible:underline"
                  >{{ item.label }}</span
                >
              </span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>
