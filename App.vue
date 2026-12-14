<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import SommaireSection from './components/sections/SommaireSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import PhotoSection from './components/sections/PhotoSection.vue'
import PodcastSection from './components/sections/PodcastSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import { useSmoothScroll } from './composables/useSmoothScroll'
import { ScrollTrigger } from './composables/gsapSetup'

const smooth = useSmoothScroll()

function refresh() {
  ScrollTrigger.refresh()
}

onMounted(() => {
  smooth.init()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)
})

onBeforeUnmount(() => {
  window.removeEventListener('load', refresh)
  smooth.destroy()
})
</script>

<template>
  <div class="relative isolate flex min-h-screen flex-col bg-night text-fg">
    <a
      href="#main-content"
      class="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-neon px-5 py-2 text-sm font-medium text-night transition-transform focus:translate-y-0"
    >
      Aller au contenu
    </a>
    <AppHeader />
    <main id="main-content" tabindex="-1" class="flex-1 outline-none">
      <HeroSection />
      <SommaireSection />
      <AboutSection />
      <PhotoSection />
      <ProjectsSection />
      <PodcastSection />
      <ContactSection />
    </main>
    <AppFooter />
    <div class="grain" aria-hidden="true"></div>
  </div>
</template>
