<script setup lang="ts">
import { ref, watch } from 'vue';
const props = withDefaults(defineProps<{ name: string; src?: string; size?: number }>(), { size: 36 });
const failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
  },
);
</script>

<template>
  <span
    class="fl-display-avatar"
    role="img"
    :aria-label="name"
    :title="name"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <img v-if="src && !failed" :src="src" alt="" @error="failed = true" />
    <template v-else>{{ Array.from(name.trim())[0] }}</template>
  </span>
</template>
