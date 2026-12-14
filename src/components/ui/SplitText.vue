<script setup>
import { computed } from 'vue'

// Renders text split into words and characters so GSAP can animate each character
// (target `[data-char]`). Each word is a mask (overflow hidden) so characters can rise
// from below. Screen readers get the plain text once; the split copy is aria-hidden.
const props = defineProps({
  text: { type: String, required: true },
  as: { type: String, default: 'span' },
})

const words = computed(() => props.text.split(' ').map((word) => Array.from(word)))
</script>

<template>
  <component :is="props.as">
    <span class="sr-only">{{ props.text }}</span>
    <span aria-hidden="true">
      <template v-for="(chars, w) in words" :key="w">
        <!-- Padding/negative margin keep accents (É, À) inside the mask. -->
        <span data-word class="-mt-[0.15em] inline-block overflow-hidden pt-[0.15em] align-top">
          <span v-for="(char, c) in chars" :key="c" data-char class="inline-block">{{ char }}</span>
        </span>
        <template v-if="w < words.length - 1">{{ ' ' }}</template>
      </template>
    </span>
  </component>
</template>
