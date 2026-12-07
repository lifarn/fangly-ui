<script setup lang="ts">
import type { FeedbackPlacement } from './placement';
import Toast from './Toast.vue';
withDefaults(
  defineProps<{
    placement?: FeedbackPlacement;
    closable?: boolean;
    showIcon?: boolean;
    type?: 'info' | 'success' | 'warning' | 'error';
    duration?: number;
    title: string;
  }>(),
  { closable: true, showIcon: true, duration: 5000 },
);
const open = defineModel<boolean>({ default: false });
const emit = defineEmits<{ close: [] }>();
</script>
<template>
  <Toast
    v-model="open"
    :placement="placement"
    :closable="closable"
    :show-icon="showIcon"
    :type="type"
    :duration="duration"
    notification
    :title="title"
    @close="emit('close')"
  >
    <slot />
  </Toast>
</template>
