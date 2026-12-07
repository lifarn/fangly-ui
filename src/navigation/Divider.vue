<script setup lang="ts">
defineProps<{ vertical?: boolean; dashed?: boolean }>();
</script>
<template>
  <div
    role="separator"
    :aria-orientation="vertical ? 'vertical' : 'horizontal'"
    class="fl-divider"
    :class="{ 'fl-divider--vertical': vertical, 'fl-divider--dashed': dashed }"
  >
    <span v-if="$slots.default"><slot /></span>
  </div>
</template>
