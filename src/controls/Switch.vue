<script setup lang="ts">
defineOptions({ inheritAttrs: false });
const model = defineModel<boolean>({ default: false });
defineProps<{ label?: string }>();
</script>
<template>
  <label class="fl-choice fl-switch">
    <input v-model="model" type="checkbox" role="switch" v-bind="$attrs" />
    <span>
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
