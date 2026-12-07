<script setup lang="ts">
withDefaults(
  defineProps<{ title: string; description?: string; status?: 'success' | 'pending' | 'error' }>(),
  { status: 'success' },
);
</script>

<template>
  <section class="fl-display-result">
    <i aria-hidden="true" :data-status="status">
      {{ { success: '✓', pending: '◷', error: '!' }[status] }}
    </i>
    <h3>{{ title }}</h3>
    <p v-if="description">{{ description }}</p>
    <slot />
  </section>
</template>
