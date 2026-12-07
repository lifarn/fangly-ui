<script setup lang="ts">
import { computed } from 'vue';
import { length } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    height?: number | string;
    horizontal?: boolean;
    label?: string;
  }>(),
  { height: 160 },
);
const label = computed(() => props.label ?? t('滚动内容'));
</script>
<template>
  <div
    role="region"
    tabindex="0"
    :aria-label="label"
    class="fl-scrollbar fl-scroll-surface"
    :class="{ 'fl-scrollbar--horizontal': horizontal }"
    :style="{
      maxHeight: length(height),
      overflowX: horizontal ? 'auto' : 'hidden',
      overflowY: horizontal ? 'hidden' : 'auto',
    }"
  >
    <slot />
  </div>
</template>
