<script setup lang="ts">
import { computed, nextTick, ref, useId, watch, onMounted, onBeforeUnmount } from 'vue';
const props = withDefaults(
  defineProps<{
    label: string;
    role?: 'menu' | 'dialog';
    placement?: 'top' | 'bottom';
  }>(),
  { role: 'dialog', placement: 'bottom' },
);
const open = defineModel<boolean>({ default: false });
const id = useId();
const trigger = ref<HTMLButtonElement>(),
  panel = ref<HTMLElement>();
const target = computed(() => trigger.value?.closest('.fl-float, dialog') ?? 'body');
const pos = ref({ left: '0px', top: '0px' });
function position() {
  if (!trigger.value || !panel.value) return;
  const a = trigger.value.getBoundingClientRect(),
    b = panel.value.getBoundingClientRect();
  const above = a.top - b.height - 6,
    below = a.bottom + 6;
  const wantsAbove =
    props.placement === 'top' ? above >= 8 : below + b.height > innerHeight - 8 && above >= 8;
  pos.value = {
    left: Math.max(8, Math.min(innerWidth - b.width - 8, a.left)) + 'px',
    top: Math.max(8, Math.min(innerHeight - b.height - 8, wantsAbove ? above : below)) + 'px',
  };
}
function outside(e: Event) {
  if (open.value && !trigger.value?.contains(e.target as Node) && !panel.value?.contains(e.target as Node))
    open.value = false;
}
function close() {
  open.value = false;
  trigger.value?.focus();
}
function handleEscape(e: KeyboardEvent) {
  if (open.value && e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    close();
  }
}
async function focusPanel() {
  if (open.value) {
    await nextTick();
    position();
    const p = panel.value;
    if (p)
      (
        p.querySelector<HTMLElement>(
          'button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]',
        ) ?? p
      ).focus();
  }
}
watch(open, focusPanel);
onMounted(() => {
  document.addEventListener('pointerdown', outside);
  document.addEventListener('focusin', outside);
  window.addEventListener('resize', position);
  document.addEventListener('scroll', position, true);
  void focusPanel();
});
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', outside);
  document.removeEventListener('focusin', outside);
  window.removeEventListener('resize', position);
  document.removeEventListener('scroll', position, true);
});
</script>
<template>
  <button
    ref="trigger"
    type="button"
    class="fl-nav-button"
    :aria-haspopup="role"
    :aria-expanded="open"
    :aria-controls="open ? id : undefined"
    @keydown="handleEscape"
    @click="open = !open"
    @keydown.down.prevent="open = true"
  >
    <slot name="trigger">{{ label }}</slot>
  </button>
  <Teleport :to="target">
    <div
      v-if="open"
      :id="id"
      ref="panel"
      class="fl-float fl-scroll-surface"
      :role="role"
      :aria-label="label"
      :style="pos"
      tabindex="-1"
      @keydown="handleEscape"
    >
      <slot :close="close" />
    </div>
  </Teleport>
</template>
