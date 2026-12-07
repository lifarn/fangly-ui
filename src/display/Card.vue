<script setup lang="ts">
defineProps<{ title?: string; soft?: boolean }>();
</script>

<template>
  <section class="fl-display-card" :class="{ 'fl-display-card-soft': soft }">
    <strong v-if="title">{{ title }}</strong>
    <slot />
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </section>
</template>
