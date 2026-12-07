<script setup lang="ts">
import { computed } from 'vue';
const props = withDefaults(defineProps<{ text: string; keyword: string; caseSensitive?: boolean }>(), {
  caseSensitive: false,
});
const parts = computed(() => {
  if (!props.keyword) return [{ value: props.text, hit: false }];
  const escaped = Array.from(props.keyword, (ch) =>
    /[a-z0-9]/i.test(ch) ? ch : '\\u{' + ch.codePointAt(0)!.toString(16) + '}',
  ).join('');
  return props.text
    .split(new RegExp('(' + escaped + ')', props.caseSensitive ? 'gu' : 'giu'))
    .map((value, index) => ({ value, hit: index % 2 === 1 }));
});
</script>

<template>
  <span class="fl-display-highlight">
    <template v-for="(part, index) in parts" :key="index">
      <mark v-if="part.hit">{{ part.value }}</mark>
      <template v-else>{{ part.value }}</template>
    </template>
  </span>
</template>
