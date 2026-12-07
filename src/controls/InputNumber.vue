<script setup lang="ts">
defineOptions({ inheritAttrs: false });
const model = defineModel<number | null>({ default: null });
defineProps<{ label?: string; unit?: string; min?: number; max?: number; step?: number | 'any' }>();
function update(event: Event) {
  const input = event.target as HTMLInputElement;
  model.value = Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : null;
}
</script>
<template>
  <label class="fl-field">
    <span v-if="label">{{ label }}</span>
    <span class="fl-input-shell">
      <input
        type="number"
        v-bind="$attrs"
        :value="model"
        :min="min"
        :max="max"
        :step="step"
        @input="update"
      />
      <span v-if="unit">{{ unit }}</span>
    </span>
  </label>
</template>
