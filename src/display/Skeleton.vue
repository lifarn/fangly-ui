<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{ variant?: 'text' | 'avatar' | 'cover'; rows?: number; label?: string }>(),
  {
    variant: 'text',
    rows: 3,
  },
);
const label = computed(() => props.label ?? t('内容加载中'));
</script>

<template>
  <div class="fl-display-skeleton" role="status" :aria-label="label">
    <i v-if="variant === 'cover'" class="fl-ghost-cover"></i>
    <template v-else>
      <i v-if="variant === 'avatar'" class="fl-ghost-avatar"></i>
      <div class="fl-ghost-lines"><i v-for="n in Math.max(0, Math.floor(rows))" :key="n"></i></div>
    </template>
  </div>
</template>
