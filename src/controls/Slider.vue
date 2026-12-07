<script setup lang="ts">
import { useId } from 'vue';
const generatedId = useId();
defineOptions({ inheritAttrs: false });
const model = defineModel<number>({ default: 50 });
withDefaults(
  defineProps<{
    label?: string;
    id?: string;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    showValue?: boolean;
  }>(),
  { min: 0, max: 100, step: 1, showValue: true },
);
</script>
<template>
  <div class="fl-field">
    <span>
      <label v-if="label" :for="id || generatedId">{{ label }}</label>
      <output v-if="showValue" :for="id || generatedId">{{ model }}{{ unit }}</output>
    </span>
    <input
      :id="id || generatedId"
      class="fl-range"
      type="range"
      v-bind="$attrs"
      v-model.number="model"
      :min="min"
      :max="max"
      :step="step"
      :aria-valuetext="unit ? model + unit : undefined"
    />
  </div>
</template>
