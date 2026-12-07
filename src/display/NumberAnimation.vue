<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { useFanglyLocale } from '../locale';
const { t, formatNumber } = useFanglyLocale();
const props = withDefaults(
  defineProps<{ to: number; from?: number; duration?: number; precision?: number; label?: string }>(),
  { from: 0, duration: 800, precision: 0 },
);
const emit = defineEmits<{ finish: [] }>();
const current = ref(props.from);
let frame = 0;
function cancel() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}
function play() {
  cancel();
  if (props.duration <= 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    current.value = props.to;
    emit('finish');
    return;
  }
  const start = performance.now();
  function advance(now: number) {
    const progress = Math.min(1, (now - start) / props.duration);
    current.value = props.from + (props.to - props.from) * progress;
    if (progress < 1) frame = requestAnimationFrame(advance);
    else {
      frame = 0;
      emit('finish');
    }
  }
  current.value = props.from;
  frame = requestAnimationFrame(advance);
}
watch(
  () => [props.from, props.to, props.duration],
  () => {
    cancel();
    current.value = props.from;
  },
);
onBeforeUnmount(cancel);
</script>

<template>
  <div class="fl-display-stat">
    <small v-if="label">{{ label }}</small>
    <strong>
      <span>{{ formatNumber(current, precision) }}</span>
    </strong>
    <button type="button" class="fl-display-button" @click="play">{{ t('播放变化') }}</button>
  </div>
</template>
