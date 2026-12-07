<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'primary' | 'soft' | 'text' | 'outline' | 'dashed';
    tone?: 'info' | 'success' | 'warning' | 'danger';
    size?: 'tiny' | 'small' | 'medium' | 'large';
    shape?: 'default' | 'round' | 'circle';
    loading?: boolean;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  { variant: 'default', size: 'medium', shape: 'default', type: 'button' },
);
</script>
<template>
  <button
    class="fl-button"
    :data-variant="variant"
    :data-tone="tone"
    :data-size="size"
    :data-shape="shape"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <span v-if="loading" class="fl-control-spinner" aria-hidden="true"></span>
    <slot />
  </button>
</template>
