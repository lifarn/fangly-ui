<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{ title?: string; description?: string; variant?: 'bookmark' | 'search' | 'folder' }>(),
  { variant: 'folder' },
);
const title = computed(() => props.title ?? t('暂无数据'));
</script>

<template>
  <div class="fl-display-empty">
    <div class="fl-paper-art" :data-variant="variant" aria-hidden="true">
      <i></i>
      <b></b>
      <span></span>
    </div>
    <strong>{{ title }}</strong>
    <p v-if="description">{{ description }}</p>
    <div v-if="$slots.default" class="fl-empty-actions"><slot /></div>
  </div>
</template>
