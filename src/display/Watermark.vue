<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(defineProps<{ text?: string; angle?: number; opacity?: number }>(), {
  angle: -16,
  opacity: 0.13,
});
const text = computed(() => props.text ?? t('内部资料'));
const tile = computed(() => {
  const txt = text.value.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c] || c);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="150" height="70"><text x="75" y="36" text-anchor="middle" font-size="13" transform="rotate(' +
    Number(props.angle) +
    ' 75 36)">' +
    txt +
    '</text></svg>';
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
});
</script>

<template>
  <div class="fl-display-watermark">
    <slot />
    <i aria-hidden="true" :style="{ maskImage: tile, opacity }"></i>
  </div>
</template>
