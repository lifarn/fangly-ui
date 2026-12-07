<script setup lang="ts">
import { computed } from 'vue';
import { highlightedCode } from './highlight';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{ code: string; language?: string; wrap?: boolean; label?: string }>();
const highlighted = computed(() => highlightedCode(props.code, props.language));
</script>

<template>
  <pre
    class="fl-display-code fl-scroll-surface"
    tabindex="0"
    :aria-label="label || t('代码')"
    :class="{ 'fl-code-wrap': wrap }"
  ><code v-if="highlighted !== null" v-html="highlighted"></code><code v-else>{{ code }}</code></pre>
</template>
