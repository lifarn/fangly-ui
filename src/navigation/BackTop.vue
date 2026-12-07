<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    target?: string | HTMLElement;
    smooth?: boolean;
    label?: string;
  }>(),
  { smooth: true },
);
const label = computed(() => props.label ?? t('回到顶部'));
const emit = defineEmits<{ click: [] }>();
function scroll() {
  const target =
    typeof props.target === 'string' ? document.querySelector(props.target) : (props.target ?? window);
  target?.scrollTo({
    top: 0,
    behavior:
      props.smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto',
  });
  emit('click');
}
</script>
<template>
  <button type="button" class="fl-backtop fl-nav-button" :aria-label="label" @click="scroll">
    <i class="fl-arrow fl-arrow--up" />
    <slot>{{ label }}</slot>
  </button>
</template>
