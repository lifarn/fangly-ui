<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    items: (string | { label: string; href?: string })[];
    separator?: string;
    label?: string;
  }>(),
  { separator: '/' },
);
const label = computed(() => props.label ?? t('面包屑'));
</script>
<template>
  <nav class="fl-breadcrumb" :aria-label="label">
    <ol>
      <li v-for="(item, i) in items" :key="i">
        <span v-if="i" aria-hidden="true" class="fl-crumb-separator">{{ separator }}</span>
        <a v-if="typeof item !== 'string' && item.href && i < items.length - 1" :href="item.href">
          {{ item.label }}
        </a>
        <span v-else :aria-current="i === items.length - 1 ? 'page' : undefined">
          {{ typeof item === 'string' ? item : item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
