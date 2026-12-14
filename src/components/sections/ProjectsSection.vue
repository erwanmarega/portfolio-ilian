<script setup>
import { onBeforeUnmount, reactive, ref, watchEffect } from 'vue'
import { musicSection, tracks } from '../../data/portfolio'
import { gsap, MOTION, MOTION_DESKTOP, useSectionAnimation } from '../../composables/gsapSetup'
import { clipReveal, parallax, revealChars, staggerIn } from '../../composables/motion'
import RunningHeader from '../ui/RunningHeader.vue'
import SplitText from '../ui/SplitText.vue'

const root = ref(null)
const headingId = `${musicSection.id}-title`

// Pasted prints around the interstitial title (decorative: the same media appears below).
const prints = [
  { src: tracks[2].images[0].src, class: 'xl:top-[12%] xl:left-[3%] xl:w-[12%] -rotate-3' },
  { src: tracks[1].video.poster, class: 'xl:top-[10%] xl:right-[4%] xl:w-[11%] rotate-2' },
  { src: tracks[0].images[1].src, class: 'xl:bottom-[9%] xl:left-[7%] xl:w-[11%] rotate-3' },
  { src: tracks[3].video.poster, class: 'xl:right-[6%] xl:bottom-[7%] xl:w-[12%] -rotate-2' },
]

const isSquare = (img) => img.width === img.height

// Square images are logos: shown big under the spec sheet, spinning with the scroll.
// The other images go in the media strip.
const logoOf = (track) => track.images.find(isSquare)
const photosOf = (track) => track.images.filter((img) => !isSquare(img))

// Surfaces alternate night / paper.
const isPaper = (i) => i % 2 === 1

// --- Videos -------------------------------------------------------------------------------
// Main videos autoplay (muted) only while visible, unless reduced motion is requested.
// A manual toggle overrides automation. Extra videos play only on hover (mouse) / tap (touch).
const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const state = reactive({ reduced: reducedQuery.matches })
const onReducedChange = (e) => (state.reduced = e.matches)
reducedQuery.addEventListener('change', onReducedChange)

const manual = reactive({}) // track index -> true/false once toggled, undefined = automatic
const visible = reactive({})
const playing = reactive({})
const previewing = reactive({})
const media = new Map() // key -> { el, track, extra }

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    visible[entry.target.dataset.key] = entry.isIntersecting
  })
})

function setMedia(key, track, el, extra = false) {
  const prev = media.get(key)
  if (prev && prev.el !== el) {
    observer.unobserve(prev.el)
    media.delete(key)
    visible[key] = false
    playing[key] = false
  }
  if (el && !media.has(key)) {
    media.set(key, { el, track, extra })
    observer.observe(el)
  }
}

function safePlay(video) {
  try {
    video.play()?.catch(() => {})
  } catch {
    // Playback refused by the browser: stay on the poster.
  }
}

watchEffect(
  () => {
    media.forEach(({ el, track, extra }, key) => {
      const auto = extra ? previewing[key] === true : (manual[track] ?? !state.reduced)
      const want = auto && visible[key] === true
      if (want && el.paused) safePlay(el)
      else if (!want && !el.paused) el.pause()
    })
  },
  { flush: 'post' },
)

function toggleVideo(track) {
  manual[track] = !playing[`main-${track}`]
}

function onExtraEnter(e, key) {
  if (e.pointerType === 'mouse') previewing[key] = true
}

function onExtraLeave(e, key) {
  if (e.pointerType === 'mouse') previewing[key] = false
}

// Touch tap or keyboard activation (detail 0); real mouse clicks are handled by hover.
function onExtraClick(e, key) {
  if (e.pointerType === 'mouse' && e.detail > 0) return
  previewing[key] = !previewing[key]
}

onBeforeUnmount(() => {
  observer.disconnect()
  media.forEach(({ el }) => el.pause())
  media.clear()
  reducedQuery.removeEventListener('change', onReducedChange)
})

// --- Animations ---------------------------------------------------------------------------
const XL_MOTION = '(prefers-reduced-motion: no-preference) and (min-width: 1280px)'
const BELOW_XL_MOTION = '(prefers-reduced-motion: no-preference) and (max-width: 1279.98px)'
const MOBILE_MOTION = '(prefers-reduced-motion: no-preference) and (max-width: 767.98px)'

// Directions the prints fly in from, one per print (same order as `prints`).
const flyIn = [
  { x: '-55vw', y: '-40vh', rotation: -20 },
  { x: '55vw', y: '-45vh', rotation: 20 },
  { x: '-50vw', y: '45vh', rotation: 18 },
  { x: '55vw', y: '40vh', rotation: -18 },
]

useSectionAnimation(root, (mm) => {
  const q = (selector) => root.value.querySelector(selector)
  const qa = (selector) => root.value.querySelectorAll(selector)

  // xl: the interstitial is pinned while a scrubbed timeline plays.
  mm.add(XL_MOTION, () => {
    const page = q('[data-interstitial]')
    const title = q('[data-interstitial-title]')
    const printEls = qa('[data-print]')
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: page,
        start: 'top top',
        end: '+=80%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
      },
    })
    tl.from(title, { scale: 1.35, duration: 0.7, ease: 'power2.out' }, 0)
    tl.from(
      title.querySelectorAll('[data-char]'),
      { yPercent: 110, duration: 0.4, stagger: 0.02, ease: 'power3.out' },
      0,
    )
    printEls.forEach((print, n) => {
      tl.from(
        print,
        { ...flyIn[n], scale: 0.6, opacity: 0, duration: 0.6, ease: 'power3.out' },
        0.1 + n * 0.07,
      )
    })
    tl.from(
      [q('[data-interstitial-script]'), q('[data-interstitial-line]')],
      { opacity: 0, y: 24, duration: 0.25, stagger: 0.08, ease: 'power2.out' },
      0.75,
    )
    tl.set({}, {}, 1)
  })

  // Below xl (no pin): title characters, then prints and line.
  mm.add(BELOW_XL_MOTION, () => {
    const page = q('[data-interstitial]')
    const title = q('[data-interstitial-title]')
    revealChars(title, { trigger: page, start: 'top 60%' })
    gsap.from(q('[data-interstitial-script]'), {
      opacity: 0,
      y: 20,
      duration: 0.9,
      delay: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: page, start: 'top 60%', toggleActions: 'play none none none' },
    })
    qa('[data-print]').forEach((print) => clipReveal(print, { start: 'top 92%' }))
    staggerIn(q('[data-interstitial-line]'), { trigger: q('[data-interstitial-line]'), y: 20 })
  })

  // Project pages (all sizes).
  mm.add(MOTION, () => {
    qa('[data-project]').forEach((article) => {
      const a = (selector) => article.querySelector(selector)
      const title = a('[data-project-title]')
      revealChars(title, { start: 'top 88%' })
      staggerIn(article.querySelectorAll('[data-project-text]'), {
        trigger: a('[data-project-text]'),
        start: 'top 85%',
      })

      const spec = a('[data-spec]')
      gsap
        .timeline({
          scrollTrigger: { trigger: spec, start: 'top 88%', toggleActions: 'play none none none' },
        })
        .from(spec.querySelectorAll('[data-hairline]'), {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.1,
        })
        .from(
          spec.querySelectorAll('[data-spec-row] > dt, [data-spec-row] > dd'),
          { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06 },
          0.15,
        )

      // Logos turn like a record while the project scrolls by.
      article.querySelectorAll('[data-logo]').forEach((logo) => {
        gsap.to(logo, {
          rotation: 360,
          ease: 'none',
          scrollTrigger: { trigger: article, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      const strip = a('[data-strip]')
      if (strip) {
        staggerIn(strip.children, { trigger: strip, start: 'top 90%', y: 40, stagger: 0.14 })
      }
    })
  })

  // Main video: simple clip reveal on mobile, rotate/scale scrub on desktop.
  mm.add(MOBILE_MOTION, () => {
    qa('[data-video-frame]').forEach((frame) => clipReveal(frame, { start: 'top 90%' }))
  })

  mm.add(MOTION_DESKTOP, () => {
    qa('[data-project]').forEach((article, i) => {
      const card = article.querySelector('[data-video-card]')
      gsap.fromTo(
        card,
        { rotation: i % 2 === 0 ? -6 : 6, scale: 0.85, yPercent: 10, willChange: 'transform' },
        {
          rotation: 0,
          scale: 1,
          yPercent: 0,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 45%', scrub: true },
        },
      )
      const lis = article.querySelectorAll('[data-strip] > li')
      lis.forEach((li, j) =>
        parallax(li, j % 2 === 0 ? -8 : 6, { trigger: article.querySelector('[data-strip]') }),
      )
    })
  })
})
</script>

<template>
  <section :id="musicSection.id" ref="root" :aria-labelledby="headingId" class="overflow-x-clip">
    <!-- Interstitial page -->
    <div
      data-interstitial
      class="relative flex min-h-svh flex-col bg-neon px-5 py-8 text-ink md:px-10 md:py-10"
    >
      <div class="mx-auto w-full max-w-7xl">
        <RunningHeader section="Projets" />
      </div>

      <div
        class="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center py-16 text-center"
      >
        <div class="relative">
          <span
            data-interstitial-script
            class="block font-script text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.1] text-ink"
            aria-hidden="true"
            >{{ musicSection.script }}</span
          >
          <SplitText
            as="h2"
            :id="headingId"
            data-interstitial-title
            class="display mx-auto max-w-[11ch] min-w-0 text-[clamp(3.5rem,10vw,9.5rem)] break-words xl:will-change-transform"
            :text="musicSection.interstitial"
          />
        </div>
        <p
          data-interstitial-line
          class="mt-14 text-sm font-bold tracking-[0.08em] uppercase md:mt-20"
        >
          {{ musicSection.title }}
        </p>
      </div>

      <div class="mx-auto grid w-full max-w-7xl grid-cols-2 gap-4 pb-8 md:grid-cols-4 xl:contents">
        <div
          v-for="print in prints"
          :key="print.src"
          data-print
          class="aspect-[3/4] overflow-hidden bg-paper xl:absolute"
          :class="print.class"
        >
          <img
            :src="print.src"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            class="size-full object-cover"
          />
        </div>
      </div>
    </div>

    <!-- One page per project -->
    <article
      v-for="(track, i) in tracks"
      :key="track.id"
      :aria-labelledby="`${track.id}-title`"
      data-project
      class="px-5 py-8 md:px-10 md:py-10"
      :class="isPaper(i) ? 'bg-paper text-ink' : 'bg-night text-fg'"
    >
      <div class="mx-auto max-w-7xl">
        <RunningHeader section="Projets" />

        <div class="grid gap-14 pt-16 pb-16 md:pt-24 md:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <!-- Text column -->
          <div class="min-w-0">
            <SplitText
              as="p"
              data-project-title
              class="display text-[clamp(3rem,9vw,7.5rem)]"
              aria-hidden="true"
              :text="`Projet N°${track.number}`"
            />
            <h3
              :id="`${track.id}-title`"
              data-project-text
              class="mt-8 text-3xl leading-tight font-bold md:text-4xl"
            >
              {{ track.title }}
            </h3>
            <p
              v-if="track.subtitle"
              data-project-text
              class="bracket mt-4 text-sm tracking-[0.06em] uppercase"
              :class="isPaper(i) ? 'text-ink-soft' : 'text-chrome'"
            >
              {{ track.subtitle }}
            </p>
            <p data-project-text class="mt-6 max-w-[60ch] text-base leading-relaxed md:text-lg">
              {{ track.body }}
            </p>

            <dl data-spec class="relative mt-10 max-w-xl text-sm md:text-base">
              <div data-spec-row class="relative grid grid-cols-[8rem_1fr] gap-4 py-3">
                <span
                  data-hairline
                  aria-hidden="true"
                  class="absolute inset-x-0 top-0 h-px"
                  :class="isPaper(i) ? 'bg-ink/20' : 'bg-line'"
                ></span>
                <dt
                  class="font-bold tracking-[0.06em] uppercase"
                  :class="isPaper(i) ? 'text-ink-soft' : 'text-chrome'"
                >
                  Type de projet
                </dt>
                <dd>{{ track.subtitle ?? track.tags[0] }}</dd>
              </div>
              <div data-spec-row class="relative grid grid-cols-[8rem_1fr] gap-4 py-3">
                <span
                  data-hairline
                  aria-hidden="true"
                  class="absolute inset-x-0 top-0 h-px"
                  :class="isPaper(i) ? 'bg-ink/20' : 'bg-line'"
                ></span>
                <dt
                  class="font-bold tracking-[0.06em] uppercase"
                  :class="isPaper(i) ? 'text-ink-soft' : 'text-chrome'"
                >
                  Domaines
                </dt>
                <dd>{{ track.tags.join(' · ') }}</dd>
              </div>
              <div
                v-if="track.links.length"
                data-spec-row
                class="relative grid grid-cols-[8rem_1fr] gap-4 py-3"
              >
                <span
                  data-hairline
                  aria-hidden="true"
                  class="absolute inset-x-0 top-0 h-px"
                  :class="isPaper(i) ? 'bg-ink/20' : 'bg-line'"
                ></span>
                <dt
                  class="font-bold tracking-[0.06em] uppercase"
                  :class="isPaper(i) ? 'text-ink-soft' : 'text-chrome'"
                >
                  Liens
                </dt>
                <dd>
                  <ul class="flex flex-col gap-1">
                    <li v-for="link in track.links" :key="link.href">
                      <a
                        :href="link.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="underline underline-offset-4"
                        >{{ link.label }}</a
                      >
                    </li>
                  </ul>
                </dd>
              </div>
              <span
                data-hairline
                aria-hidden="true"
                class="absolute inset-x-0 bottom-0 h-px"
                :class="isPaper(i) ? 'bg-ink/20' : 'bg-line'"
              ></span>
            </dl>

            <div v-if="logoOf(track)" class="mt-14 flex justify-center lg:mt-20">
              <img
                data-logo
                :src="logoOf(track).src"
                :alt="logoOf(track).alt"
                :width="logoOf(track).width"
                :height="logoOf(track).height"
                loading="lazy"
                decoding="async"
                class="aspect-square w-3/4 max-w-sm rounded-full border border-neon/50 object-cover shadow-[0_25px_60px_-12px_rgb(91_108_255/0.45)]"
              />
            </div>
          </div>

          <!-- Media column -->
          <div class="flex min-w-0 flex-col items-start gap-8">
            <figure data-video-card class="w-[min(100%,22rem)]">
              <div data-video-frame class="relative aspect-[9/16] overflow-hidden bg-velvet">
                <video
                  :ref="(el) => setMedia(`main-${i}`, i, el)"
                  :data-key="`main-${i}`"
                  :src="track.video.src"
                  :poster="track.video.poster"
                  :aria-label="track.video.label"
                  class="absolute inset-0 size-full object-cover"
                  muted
                  loop
                  playsinline
                  preload="metadata"
                  @play="playing[`main-${i}`] = true"
                  @pause="playing[`main-${i}`] = false"
                ></video>
                <button
                  type="button"
                  class="absolute right-3 bottom-3 z-10 grid size-11 place-items-center border border-ink bg-paper text-ink transition-colors hover:bg-neon"
                  :aria-pressed="playing[`main-${i}`] === true"
                  @click="toggleVideo(i)"
                >
                  <span class="sr-only">{{
                    playing[`main-${i}`] ? 'Mettre en pause' : 'Lire la vidéo'
                  }}</span>
                  <svg viewBox="0 0 24 24" class="size-4 fill-current" aria-hidden="true">
                    <path v-if="playing[`main-${i}`]" d="M6 4h4v16H6zM14 4h4v16h-4z" />
                    <path v-else d="M7 4l13 8-13 8z" />
                  </svg>
                </button>
              </div>
              <figcaption
                class="mt-3 text-sm"
                :class="isPaper(i) ? 'text-ink-soft' : 'text-chrome'"
              >
                {{ track.video.label }}
              </figcaption>
            </figure>

            <ul
              v-if="photosOf(track).length || track.extraVideos"
              data-strip
              class="grid w-full max-w-xl grid-cols-2 items-start gap-4 sm:grid-cols-3"
            >
              <li
                v-for="(img, j) in photosOf(track)"
                :key="img.src"
                :class="j % 2 === 1 ? 'mt-6' : ''"
              >
                <div v-tilt="6" class="overflow-hidden">
                  <img
                    :src="img.src"
                    :alt="img.alt"
                    :width="img.width"
                    :height="img.height"
                    loading="lazy"
                    decoding="async"
                    class="block h-auto w-full object-cover"
                  />
                </div>
              </li>
              <li
                v-for="(clip, k) in track.extraVideos"
                :key="clip.src"
                :class="(photosOf(track).length + k) % 2 === 1 ? 'mt-6' : ''"
              >
                <button
                  type="button"
                  class="relative block aspect-[9/16] w-full overflow-hidden bg-velvet"
                  :aria-label="`${clip.label} (lecture au survol ou au toucher)`"
                  :aria-pressed="previewing[`extra-${i}-${k}`] === true"
                  @pointerenter="onExtraEnter($event, `extra-${i}-${k}`)"
                  @pointerleave="onExtraLeave($event, `extra-${i}-${k}`)"
                  @click="onExtraClick($event, `extra-${i}-${k}`)"
                >
                  <video
                    :ref="(el) => setMedia(`extra-${i}-${k}`, i, el, true)"
                    :data-key="`extra-${i}-${k}`"
                    :src="clip.src"
                    :poster="clip.poster"
                    aria-hidden="true"
                    class="absolute inset-0 size-full object-cover"
                    muted
                    loop
                    playsinline
                    preload="metadata"
                  ></video>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
