<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(defineProps<{ active?: boolean; label?: string; size?: number }>(), {
  active: true,
  size: 18,
});
const label = computed(() => props.label ?? t('加载中'));
</script>
<template>
  <div class="fl-spin" :aria-busy="active">
    <div v-if="$slots.default" :class="{ 'fl-spin-muted': active }">
      <slot />
    </div>
    <div v-if="active" role="status" class="fl-spin-status" :class="{ 'fl-spin-overlay': $slots.default }">
      <i aria-hidden="true" :style="{ width: size + 'px', height: size + 'px' }" />
      {{ label }}
    </div>
  </div>
</template>
