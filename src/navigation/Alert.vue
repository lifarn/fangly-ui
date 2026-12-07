<script setup lang="ts">
import ButtonIcon from '../ButtonIcon.vue';
import { ref } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
withDefaults(
  defineProps<{
    title?: string;
    type?: 'info' | 'success' | 'warning' | 'error';
    closable?: boolean;
  }>(),
  { type: 'info' },
);
const emit = defineEmits<{ close: [] }>();
const visible = ref(true);
</script>
<template>
  <div
    v-if="visible"
    class="fl-alert"
    :class="'fl-tone-' + type"
    :role="type === 'error' ? 'alert' : 'status'"
  >
    <span class="fl-status-icon" aria-hidden="true">
      {{ { info: 'i', success: '✓', warning: '!', error: '×' }[type] }}
    </span>
    <div>
      <strong v-if="title">{{ title }}</strong>
      <slot />
    </div>
    <button
      v-if="closable"
      type="button"
      class="fl-close"
      :aria-label="t('关闭提示')"
      @click="
        visible = false;
        emit('close');
      "
    >
      <ButtonIcon name="close" />
    </button>
  </div>
</template>
