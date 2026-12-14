<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { gsap, MOTION } from '../../composables/gsapSetup'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const props = defineProps({
  photos: { type: Array, required: true },
})

const { stop, start } = useSmoothScroll()

const dialog = ref(null)
const image = ref(null)
const closeButton = ref(null)
const index = ref(0)
let opener = null

const photo = computed(() => props.photos[index.value])
const counter = computed(() => `${index.value + 1} / ${props.photos.length}`)

function open(i, trigger) {
  if (!dialog.value || dialog.value.open) return
  opener = trigger ?? document.activeElement
  index.value = i
  stop()
  dialog.value.showModal()
  nextTick(() => closeButton.value?.focus())
}

function close() {
  dialog.value?.close()
}

// Fired for Escape, close button and backdrop alike.
function onClose() {
  start()
  gsap.killTweensOf(image.value)
  opener?.focus?.({ preventScroll: true })
  opener = null
}

function go(step) {
  const count = props.photos.length
  const next = (index.value + step + count) % count
  const animate = window.matchMedia(MOTION).matches && image.value
  if (!animate) {
    index.value = next
    return
  }
  const el = image.value
  gsap.killTweensOf(el)
  gsap
    .timeline()
    .to(el, { opacity: 0, duration: 0.12 })
    .call(() => {
      index.value = next
    })
    .to(el, { opacity: 1, duration: 0.18 })
}

function onKeydown(event) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    go(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    go(-1)
  }
}

function onBackdrop(event) {
  if (event.target === event.currentTarget) close()
}

onBeforeUnmount(() => {
  if (dialog.value?.open) start()
  gsap.killTweensOf(image.value)
})

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    data-lenis-prevent
    aria-label="Galerie photo"
    class="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-night p-0 text-fg backdrop:bg-transparent"
    @close="onClose"
    @keydown="onKeydown"
  >
    <div
      class="grid h-full w-full grid-cols-[auto_1fr_auto] grid-rows-[1fr_auto] items-center gap-x-2 px-3 pt-16 pb-4 md:gap-x-6 md:px-8"
      @click="onBackdrop"
    >
      <button
        type="button"
        class="flex h-12 items-center gap-2 border border-fg/40 px-3 text-sm font-bold tracking-[0.08em] text-fg uppercase transition-colors hover:bg-fg hover:text-night md:px-4"
        aria-label="Photo précédente"
        @click="go(-1)"
      >
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 5l-7 7 7 7" stroke-linecap="square" stroke-linejoin="miter" />
        </svg>
        <span class="hidden sm:inline">Préc.</span>
      </button>

      <div class="flex h-full min-h-0 items-center justify-center" @click="onBackdrop">
        <img
          v-if="photo"
          ref="image"
          :src="photo.src"
          :alt="photo.alt"
          :width="photo.width"
          :height="photo.height"
          decoding="async"
          class="max-h-full max-w-full object-contain"
        />
      </div>

      <button
        type="button"
        class="flex h-12 items-center gap-2 border border-fg/40 px-3 text-sm font-bold tracking-[0.08em] text-fg uppercase transition-colors hover:bg-fg hover:text-night md:px-4"
        aria-label="Photo suivante"
        @click="go(1)"
      >
        <span class="hidden sm:inline">Suiv.</span>
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 5l7 7-7 7" stroke-linecap="square" stroke-linejoin="miter" />
        </svg>
      </button>

      <p class="display col-span-3 pt-3 text-center text-2xl text-fg" aria-live="polite">
        {{ counter }}
      </p>
    </div>

    <button
      ref="closeButton"
      type="button"
      class="absolute top-4 right-4 border border-fg/40 px-5 py-2.5 text-sm font-bold tracking-[0.08em] text-fg uppercase transition-colors hover:bg-fg hover:text-night md:right-8"
      @click="close"
    >
      Fermer
    </button>
  </dialog>
</template>
