<script setup lang="ts">
import { length } from './options';
withDefaults(defineProps<{ columns?: number | string; gap?: number | string }>(), {
  columns: 3,
  gap: 12,
});
</script>
<template>
  <div
    class="fl-grid"
    :style="{
      gridTemplateColumns:
        typeof columns === 'number' ? 'repeat(' + Math.max(1, columns) + ',minmax(0,1fr))' : columns,
      gap: length(gap),
    }"
  >
    <slot />
  </div>
</template>
