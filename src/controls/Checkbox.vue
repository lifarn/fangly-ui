<script setup lang="ts">
defineOptions({ inheritAttrs: false });
const model = defineModel<boolean>({ default: false });
defineProps<{ label?: string; indeterminate?: boolean }>();
</script>
<template>
  <label class="fl-choice">
    <input v-model="model" type="checkbox" v-bind="$attrs" :indeterminate="!!indeterminate" />
    <span>
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
