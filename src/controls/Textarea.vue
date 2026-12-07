<script setup lang="ts">
defineOptions({ inheritAttrs: false });
const model = defineModel<string>({ default: '' });
withDefaults(defineProps<{ label?: string; maxlength?: number; rows?: number; showCount?: boolean }>(), {
  rows: 3,
});
</script>
<template>
  <label class="fl-field">
    <span v-if="label">{{ label }}</span>
    <textarea
      v-bind="$attrs"
      v-model="model"
      class="fl-text-control fl-scroll-surface"
      :rows="rows"
      :maxlength="maxlength"
    ></textarea>
    <small v-if="showCount" class="fl-control-hint">
      {{ model.length }}
      <template v-if="maxlength !== undefined">/ {{ maxlength }}</template>
    </small>
  </label>
</template>
