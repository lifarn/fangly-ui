<script setup lang="ts">
withDefaults(defineProps<{ items: string[]; current?: number; vertical?: boolean }>(), { current: 1 });
</script>
<template>
  <ol class="fl-steps" :class="{ 'fl-steps--vertical': vertical }">
    <li
      v-for="(item, i) in items"
      :key="i"
      :aria-current="current === i + 1 ? 'step' : undefined"
      :class="{ 'is-past': i + 1 < current }"
    >
      <i aria-hidden="true">{{ current > i + 1 ? '✓' : i + 1 }}</i>
      <span>{{ item }}</span>
    </li>
  </ol>
</template>
