<script setup>
import { contact, footer } from '../../data/portfolio'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const { scrollTo } = useSmoothScroll()
</script>

<template>
  <footer class="border-t border-line bg-night text-fg">
    <div
      class="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs font-bold tracking-[0.08em] uppercase sm:flex-row sm:items-center sm:justify-between md:px-10"
    >
      <p>{{ footer.copyright }}</p>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a :href="`mailto:${contact.email}`" class="link-glow py-1 break-all">{{
          contact.email
        }}</a>
        <button type="button" class="link-glow cursor-pointer py-1" @click="scrollTo(0)">
          Retour en haut
        </button>
      </div>
    </div>
  </footer>
</template>
