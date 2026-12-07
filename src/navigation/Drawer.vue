<script setup lang="ts">
import DialogPanel from './DialogPanel.vue';
withDefaults(
  defineProps<{
    title: string;
    width?: string;
    closeOnBackdrop?: boolean;
    placement?: 'left' | 'right';
  }>(),
  { closeOnBackdrop: true },
);
const open = defineModel<boolean>({ default: false });
const emit = defineEmits<{ close: [] }>();
</script>
<template>
  <DialogPanel
    v-model="open"
    :title="title"
    :width="width"
    :close-on-backdrop="closeOnBackdrop"
    drawer
    :placement="placement"
    @close="emit('close')"
  >
    <slot />
    <template v-if="$slots.footer" #footer="{ close }"><slot name="footer" :close="close" /></template>
  </DialogPanel>
</template>
