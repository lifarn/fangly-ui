<script setup lang="ts">
import { length } from './options';
withDefaults(
  defineProps<{
    vertical?: boolean;
    wrap?: boolean;
    gap?: number | string;
    align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
    justify?: 'start' | 'end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  }>(),
  { gap: 8, align: 'center', justify: 'start' },
);
</script>
<template>
  <div
    class="fl-space"
    :style="{
      display: 'flex',
      gap: length(gap),
      flexDirection: vertical ? 'column' : 'row',
      flexWrap: wrap ? 'wrap' : 'nowrap',
      alignItems: align,
      justifyContent: justify,
    }"
  >
    <slot />
  </div>
</template>
