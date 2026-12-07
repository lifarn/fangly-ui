<script setup lang="ts">
import ButtonIcon from '../ButtonIcon.vue';
import { onBeforeUnmount, ref, useId, watchEffect } from 'vue';
import { useFanglyLocale } from '../locale';
import { setFeedbackDialog } from './feedbackHost';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    title: string;
    drawer?: boolean;
    placement?: 'left' | 'right';
    width?: string;
    closeOnBackdrop?: boolean;
  }>(),
  { placement: 'right', closeOnBackdrop: true },
);
const emit = defineEmits<{ 'update:modelValue': [value: boolean]; close: [] }>();
const panel = ref<HTMLDialogElement>();
const id = useId();
function close() {
  if (props.modelValue) {
    emit('update:modelValue', false);
    emit('close');
  }
}
watchEffect(
  () => {
    const dialog = panel.value;
    if (!dialog) return;
    if (props.modelValue && !dialog.open) {
      dialog.showModal();
      setFeedbackDialog(dialog, true);
    } else if (!props.modelValue && dialog.open) {
      dialog.close();
      setFeedbackDialog(dialog, false);
    }
  },
  { flush: 'post' },
);
function nativeClose() {
  if (panel.value && !panel.value.open) {
    setFeedbackDialog(panel.value, false);
    close();
  }
}
onBeforeUnmount(() => {
  if (panel.value) setFeedbackDialog(panel.value, false);
});
function backdrop(e: MouseEvent) {
  if (!props.closeOnBackdrop || e.target !== panel.value || !panel.value) return;
  const r = panel.value.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
}
</script>
<template>
  <Teleport to="body">
    <dialog
      ref="panel"
      class="fl-dialog fl-scroll-surface"
      :class="{
        'fl-drawer': drawer,
        'fl-drawer--left': drawer && placement === 'left',
      }"
      :aria-labelledby="id"
      :style="{ width }"
      @click="backdrop"
      @cancel.prevent="close"
      @close="nativeClose"
    >
      <header>
        <h2 :id="id">{{ title }}</h2>
        <button type="button" class="fl-close" :aria-label="t('关闭')" @click="close">
          <ButtonIcon name="close" />
        </button>
      </header>
      <div class="fl-dialog-body"><slot /></div>
      <footer v-if="$slots.footer" class="fl-actions">
        <slot name="footer" :close="close" />
      </footer>
    </dialog>
  </Teleport>
</template>
