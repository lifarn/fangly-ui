<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId } from 'vue';
const props = defineProps<{
  disabled?: boolean;
  label?: string;
  placeholder: string;
  calendar?: boolean;
}>();
const emit = defineEmits<{ opening: [] }>();
const id = useId();
const anchor = ref<HTMLButtonElement>();
const panel = ref<HTMLElement>();
const opened = ref(false);
function position() {
  if (!anchor.value || !panel.value) return;
  const a = anchor.value.getBoundingClientRect();
  const p = panel.value;
  p.style.width = Math.min(props.calendar ? 304 : a.width, innerWidth - 16) + 'px';
  p.style.left = Math.max(8, Math.min(a.left, innerWidth - p.offsetWidth - 8)) + 'px';
  p.style.top =
    Math.max(
      8,
      a.bottom + 6 + p.offsetHeight <= innerHeight - 8 ? a.bottom + 6 : a.top - p.offsetHeight - 6,
    ) + 'px';
}
function cleanup() {
  window.removeEventListener('resize', position);
  document.removeEventListener('scroll', position, true);
}
async function toggle() {
  opened.value = !!panel.value?.matches(':popover-open');
  cleanup();
  if (!opened.value) return;
  emit('opening');
  await nextTick();
  position();
  const focus =
    panel.value?.querySelector<HTMLElement>(
      '[aria-selected="true"]:enabled, [aria-pressed="true"]:enabled',
    ) || panel.value?.querySelector<HTMLElement>('button:enabled');
  focus?.focus({ preventScroll: true });
  window.addEventListener('resize', position);
  document.addEventListener('scroll', position, true);
}
function close() {
  panel.value?.hidePopover();
  anchor.value?.focus();
}
onBeforeUnmount(cleanup);
defineExpose({ close });
</script>
<template>
  <div class="fl-field">
    <slot name="fields" />
    <label v-if="label" :for="id + '-trigger'">{{ label }}</label>
    <button
      :id="id + '-trigger'"
      ref="anchor"
      type="button"
      class="fl-picker-trigger"
      :disabled="disabled"
      :aria-label="label ? undefined : placeholder"
      :aria-expanded="opened"
      :aria-controls="id"
      :aria-haspopup="calendar ? 'dialog' : 'listbox'"
      :popovertarget="id"
    >
      <span>
        <slot name="value">{{ placeholder }}</slot>
      </span>
      <i aria-hidden="true" :class="calendar ? 'fl-calendar-icon' : 'fl-caret'"></i>
    </button>
    <div
      :id="id"
      ref="panel"
      class="fl-field-popup fl-scroll-surface"
      popover="auto"
      :role="calendar ? 'dialog' : undefined"
      :aria-label="calendar ? label || placeholder : undefined"
      @toggle="toggle"
    >
      <slot />
    </div>
  </div>
</template>
