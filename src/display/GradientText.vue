<script setup lang="ts">
withDefaults(defineProps<{ from?: string; to?: string; angle?: number }>(), {
  from: 'var(--fl-ink)',
  to: 'var(--fl-muted)',
  angle: 110,
});
</script>

<template>
  <strong
    class="fl-display-gradient"
    :style="{ backgroundImage: 'linear-gradient(' + angle + 'deg,' + from + ',' + to + ')' }"
  >
    <slot />
  </strong>
</template>
