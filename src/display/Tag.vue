<script setup lang="ts">
import ButtonIcon from '../ButtonIcon.vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
defineProps<{
  tone?: 'neutral' | 'success' | 'warning';
  outline?: boolean;
  closable?: boolean;
  closeLabel?: string;
}>();
defineEmits<{ close: [] }>();
</script>

<template>
  <span class="fl-display-tag" :class="{ 'fl-tag-outline': outline }" :data-tone="tone">
    <slot />
    <button
      v-if="closable"
      class="fl-tag-close"
      type="button"
      :aria-label="closeLabel || t('移除标签')"
      @click="$emit('close')"
    >
      <ButtonIcon name="close" />
    </button>
  </span>
</template>
