<script setup lang="ts">
import { useFanglyLocale } from '../locale';
const { formatNumber } = useFanglyLocale();
defineProps<{ label: string; value: number; precision?: number; unit?: string; note?: string }>();
</script>

<template>
  <div class="fl-display-stat">
    <small>{{ label }}</small>
    <strong>
      {{ formatNumber(value, precision) }}
      <small v-if="unit">{{ unit }}</small>
    </strong>
    <small v-if="note">{{ note }}</small>
    <slot />
  </div>
</template>
