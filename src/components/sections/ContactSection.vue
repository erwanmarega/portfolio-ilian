<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { contact } from '../../data/portfolio'
import { MOTION, useSectionAnimation } from '../../composables/gsapSetup'
import { revealChars, staggerIn } from '../../composables/motion'
import SplitText from '../ui/SplitText.vue'
import RunningHeader from '../ui/RunningHeader.vue'

const headingId = `${contact.id}-title`
const root = ref(null)
const canCopy = typeof navigator !== 'undefined' && !!navigator.clipboard?.writeText
const copied = ref(false)
let copiedTimer = 0

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(contact.email)
  } catch {
    return
  }
  copied.value = true
  clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}

onBeforeUnmount(() => clearTimeout(copiedTimer))

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    const heading = root.value.querySelector(`#${headingId}`)
    revealChars(heading, { start: 'top 70%' })
    staggerIn(root.value.querySelectorAll('[data-in]'), { trigger: heading, start: 'top 70%' })
  })
})
</script>

<template>
  <section
    :id="contact.id"
    ref="root"
    :aria-labelledby="headingId"
    class="overflow-x-clip bg-neon px-5 py-20 text-ink md:px-10 md:py-28"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-12 md:gap-16">
      <RunningHeader section="Contact" />

      <div class="relative min-w-0">
        <SplitText
          :id="headingId"
          as="h2"
          class="display text-[clamp(4rem,16vw,14rem)]"
          :text="contact.title"
        />
        <span
          data-in
          aria-hidden="true"
          class="mt-2 block pl-[8%] font-script text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.1]"
        >
          {{ contact.script }}
        </span>
      </div>

      <div class="flex flex-col items-start gap-5">
        <a
          data-in
          :href="`mailto:${contact.email}`"
          class="display text-[clamp(1.75rem,5.5vw,4.5rem)] break-all underline decoration-2 underline-offset-8 hover:no-underline"
        >
          {{ contact.email }}
        </a>
        <div v-if="canCopy" data-in class="relative flex items-center">
          <button
            v-magnetic="0.3"
            type="button"
            class="cursor-pointer border-2 border-ink px-5 py-2 text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:bg-ink hover:text-neon"
            @click="copyEmail"
          >
            Copier l’adresse
          </button>
          <span
            class="absolute top-full left-0 mt-2 text-sm font-bold whitespace-nowrap"
            aria-live="polite"
          >
            {{ copied ? 'Adresse copiée' : '' }}
          </span>
        </div>
      </div>

      <ul class="flex flex-wrap gap-x-8 gap-y-3 pt-4 text-sm font-bold tracking-[0.08em] uppercase">
        <li v-for="social in contact.socials" :key="social.href" data-in>
          <a
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="border-b-2 border-ink pb-1 hover:border-transparent"
          >
            {{ social.label }} {{ social.handle }}
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
