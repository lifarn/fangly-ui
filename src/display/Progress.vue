<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(defineProps<{ value?: number; max?: number; label?: string }>(), {
  max: 100,
});
const label = computed(() => props.label ?? t('完成进度'));
</script>

<template>
  <label class="fl-display-progress">
    <span>
      {{ label }}
      <template v-if="value != null">
        · {{ Math.round(Math.min(1, Math.max(0, value / Math.max(1, max))) * 100) }}%
      </template>
    </span>
    <progress :max="Math.max(1, max)" :value="value" />
  </label>
</template>
