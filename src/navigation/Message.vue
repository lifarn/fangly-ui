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
  }>(),
  { closable: true, showIcon: true, duration: 3000 },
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
    @close="emit('close')"
    ><slot
  /></Toast>
</template>
