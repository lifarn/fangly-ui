<script setup lang="ts">
withDefaults(defineProps<{ as?: 'h1' | 'h2' | 'h3' | 'p' | 'small' | 'blockquote' | 'code' }>(), {
  as: 'p',
});
</script>

<template>
  <component :is="as" class="fl-display-type"><slot /></component>
</template>
