<script setup lang="ts">
import type { FeedbackPlacement } from './placement';
import { acquireFeedbackHost, releaseFeedbackHost } from './feedbackHost';
import ButtonIcon from '../ButtonIcon.vue';
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    notification?: boolean;
    title?: string;
    placement?: FeedbackPlacement;
    closable?: boolean;
    closeLabel?: string | (() => string);
    showIcon?: boolean;
    type?: 'info' | 'success' | 'warning' | 'error';
    duration: number;
  }>(),
  { type: 'info', closable: true, showIcon: true },
);
const emit = defineEmits<{ 'update:modelValue': [open: boolean]; close: [] }>();
const host = ref<HTMLElement>();
let timer: ReturnType<typeof setTimeout> | undefined;
function close() {
  emit('update:modelValue', false);
  emit('close');
}
function schedule() {
  clearTimeout(timer);
  if (host.value && props.modelValue && props.duration > 0) timer = setTimeout(close, props.duration);
}
watch(() => [props.modelValue, props.duration, host.value], schedule);
function pause() {
  clearTimeout(timer);
}
onMounted(() => {
  watch(
    () => props.placement ?? (props.notification ? 'top-right' : 'top'),
    (placement, _, onCleanup) => {
      host.value = acquireFeedbackHost(placement);
      onCleanup(() => releaseFeedbackHost(placement));
    },
    { immediate: true },
  );
});
onBeforeUnmount(pause);
</script>
<template>
  <Teleport v-if="host" :to="host">
    <div
      v-if="modelValue"
      class="fl-toast"
      :class="['fl-tone-' + type, { 'fl-toast--notice': notification }]"
      :role="type === 'error' ? 'alert' : 'status'"
      @mouseenter="pause"
      @mouseleave="schedule"
      @focusin="pause"
      @focusout="schedule"
    >
      <i v-if="showIcon" class="fl-status-icon" aria-hidden="true">
        <svg
          v-if="!notification && (type === 'success' || type === 'error')"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path :d="type === 'success' ? 'm2 6 2.5 2.5L10 3' : 'M3 3l6 6m0-6L3 9'" />
        </svg>
        <template v-else>{{ { info: 'i', success: '✓', warning: '!', error: '×' }[type] }}</template>
      </i>
      <div>
        <strong v-if="title">{{ title }}</strong>
        <slot />
      </div>
      <button
        v-if="closable"
        class="fl-close"
        type="button"
        :aria-label="typeof closeLabel === 'function' ? closeLabel() : (closeLabel ?? t('关闭提示'))"
        @click="close"
      >
        <ButtonIcon name="close" />
      </button>
    </div>
  </Teleport>
</template>
