<script setup lang="ts">
defineProps<{ name: 'previous' | 'next' | 'close' }>();
const paths = {
  previous: 'M10.25 3.5 5.75 8 10.25 12.5',
  next: 'M5.75 3.5 10.25 8 5.75 12.5',
  close: 'M4 4 12 12 M12 4 4 12',
};
</script>
<template>
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="paths[name]" />
  </svg>
</template>
