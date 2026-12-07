<script setup lang="ts">
import { ref } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
withDefaults(defineProps<{ lines?: number; expandable?: boolean }>(), { lines: 1 });
const expanded = ref(false);
</script>

<template>
  <div class="fl-display-ellipsis">
    <div
      :class="{ 'fl-display-clamped': !expandable || !expanded }"
      :style="{ WebkitLineClamp: Math.max(1, lines) }"
    >
      <slot />
    </div>
    <button
      v-if="expandable"
      type="button"
      class="fl-display-button"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      {{ expanded ? t('收起全文') : t('展开全文') }}
    </button>
  </div>
</template>
