<script setup lang="ts">
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
withDefaults(defineProps<{ value?: number; max?: number; dot?: boolean; label?: string }>(), {
  value: 0,
  max: 99,
});
</script>

<template>
  <span class="fl-display-badge">
    <span v-if="dot" class="fl-badge-dot" :aria-label="label || t('在线')" role="img"></span>
    <slot />
    <b v-if="!dot" :aria-label="label">{{ value > max ? max + '+' : value }}</b>
  </span>
</template>
