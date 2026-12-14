<script setup>
import { profile } from '../../data/portfolio'

// Printed-portfolio running header: "PORTFOLIO · <section> · <name>" at the top of a page.
// Inherits the text colour of its surface. Decorative (the section has its own heading).
defineProps({
  section: { type: String, required: true },
})
</script>

<template>
  <div
    class="grid grid-cols-2 gap-4 text-xs font-bold tracking-[0.08em] uppercase md:grid-cols-[1fr_1fr_auto] md:text-sm"
    aria-hidden="true"
  >
    <span>Portfolio</span>
    <span>{{ section }}</span>
    <span class="hidden md:block">{{ profile.name }}</span>
  </div>
</template>
