<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{
  entries: { time: string; level: string; message: string }[];
  level?: string;
  label?: string;
}>();
const visible = computed(() => props.entries.filter((row) => !props.level || row.level === props.level));
</script>

<template>
  <div class="fl-display-log fl-scroll-surface" role="log" tabindex="0" :aria-label="label || t('任务日志')">
    <p v-for="(line, index) in visible" :key="index" :data-level="line.level">
      <span>{{ line.time }}</span>
      　
      <b>{{ line.level }}</b>
      　{{ line.message }}
    </p>
    <p v-if="!visible.length">{{ t('暂无记录') }}</p>
  </div>
</template>
