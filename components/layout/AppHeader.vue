<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { nav, profile } from '../../data/portfolio'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const { scrollTo, stop, start } = useSmoothScroll()

const scrolled = ref(false)
const hidden = ref(false)
const open = ref(false)
const active = ref('')
const menuButton = ref(null)
const overlay = ref(null)

let lastY = 0
let observer = null
const desktopQuery = window.matchMedia('(min-width: 768px)')

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 40
  hidden.value = !open.value && y > lastY && y > 500
  lastY = y
}

function focusTarget(href) {
  const el = document.getElementById(href.slice(1))
  if (!el) return
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

function go(event, href) {
  event.preventDefault()
  if (open.value) closeMenu(false)
  scrollTo(href)
  focusTarget(href)
}

function goTop(event) {
  event.preventDefault()
  if (open.value) closeMenu(false)
  scrollTo(0)
}

async function openMenu() {
  open.value = true
  hidden.value = false
  stop()
  await nextTick()
  overlay.value?.querySelector('[data-menu-link]')?.focus()
}

function closeMenu(returnFocus = true) {
  if (!open.value) return
  open.value = false
  start()
  if (returnFocus) menuButton.value?.focus()
}

function toggleMenu() {
  if (open.value) closeMenu()
  else openMenu()
}

function onKeydown(event) {
  if (!open.value) return
  if (event.key === 'Escape') {
    closeMenu()
    return
  }
  if (event.key !== 'Tab') return
  const items = [menuButton.value, ...overlay.value.querySelectorAll('[data-menu-link]')]
  const first = items[0]
  const last = items[items.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function onBreakpoint(event) {
  if (event.matches) closeMenu(false)
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  desktopQuery.addEventListener('change', onBreakpoint)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id
        else if (active.value === entry.target.id) active.value = ''
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  nav.forEach(({ href }) => {
    const el = document.getElementById(href.slice(1))
    if (el) observer.observe(el)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  desktopQuery.removeEventListener('change', onBreakpoint)
  observer?.disconnect()
  if (open.value) start()
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 h-[72px]" @focusin="hidden = false">
    <div
      class="relative z-20 flex h-full items-center justify-between px-5 transition-transform duration-500 ease-out-expo md:px-10"
      :class="hidden ? '-translate-y-full' : 'translate-y-0'"
    >
      <div
        class="absolute inset-0 -z-10 border-b border-line bg-night/90 backdrop-blur-md"
        aria-hidden="true"
      ></div>

      <a
        href="#"
        class="font-display text-3xl leading-none tracking-wide text-fg"
        :aria-label="`${profile.name}, retour en haut`"
        @click="goTop"
      >
        {{ profile.initials }}
      </a>

      <nav class="hidden md:block" aria-label="Navigation principale">
        <ul class="flex items-center gap-8">
          <li v-for="item in nav" :key="item.href">
            <a
              :href="item.href"
              class="border-b-2 py-1.5 text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:text-neon"
              :class="
                active === item.href.slice(1)
                  ? 'border-neon text-fg'
                  : 'border-transparent text-chrome'
              "
              :aria-current="active === item.href.slice(1) ? 'true' : undefined"
              @click="go($event, item.href)"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>

      <button
        ref="menuButton"
        type="button"
        class="cursor-pointer border border-fg px-4 py-2 text-xs font-bold tracking-[0.12em] text-fg uppercase md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="toggleMenu"
      >
        {{ open ? 'Fermer' : 'Menu' }}
      </button>
    </div>

    <div
      v-if="open"
      id="mobile-menu"
      ref="overlay"
      class="fixed inset-0 z-10 flex flex-col justify-center bg-neon px-5 pt-[72px] text-ink md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <nav aria-label="Navigation mobile">
        <ul class="flex flex-col gap-2">
          <li v-for="(item, i) in nav" :key="item.href">
            <a
              :href="item.href"
              data-menu-link
              class="display flex items-baseline gap-4 py-1 text-[clamp(2.75rem,14vw,4.5rem)] underline-offset-8 hover:underline focus-visible:underline"
              :aria-current="active === item.href.slice(1) ? 'true' : undefined"
              @click="go($event, item.href)"
            >
              <span class="text-[0.4em]">{{ String(i + 2).padStart(2, '0') }}</span>
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
