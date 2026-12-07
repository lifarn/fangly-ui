<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(defineProps<{ seconds?: number }>(), { seconds: 30 });
const emit = defineEmits<{ finish: [] }>();
const remaining = ref(0);
const running = ref(false);
let deadline = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const clock = computed(() => {
  const total = Math.ceil(remaining.value / 1000);
  return [Math.floor(total / 60), total % 60].map((x) => String(x).padStart(2, '0')).join(':');
});
function stop() {
  running.value = false;
  clearInterval(timer);
}
function tick() {
  remaining.value = Math.max(0, deadline - Date.now());
  if (!remaining.value) {
    stop();
    emit('finish');
  }
}
function reset() {
  stop();
  remaining.value = Math.max(0, props.seconds) * 1000;
}
function toggle() {
  if (running.value) {
    tick();
    stop();
  } else if (remaining.value > 0) {
    deadline = Date.now() + remaining.value;
    running.value = true;
    timer = setInterval(tick, 100);
  }
}
watch(() => props.seconds, reset, { immediate: true });
onBeforeUnmount(stop);
</script>

<template>
  <div class="fl-display-count">
    <output role="timer">{{ clock }}</output>
    <button type="button" class="fl-display-button" :disabled="remaining <= 0" @click="toggle">
      {{ running ? t('暂停') : remaining < seconds * 1000 ? t('继续') : t('开始') }}
    </button>
    <button type="button" class="fl-display-button" @click="reset">{{ t('重置') }}</button>
  </div>
</template>
