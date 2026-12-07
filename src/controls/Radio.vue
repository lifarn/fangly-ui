<script setup lang="ts">
import { useId } from 'vue';
import { optionList, type Choice } from './options';
const model = defineModel<string>({ default: '' });
defineProps<{
  options: Choice[];
  label?: string;
  name?: string;
  form?: string;
  segmented?: boolean;
  disabled?: boolean;
}>();
const id = useId();
</script>
<template>
  <fieldset class="fl-choices" :disabled="disabled">
    <legend v-if="label">{{ label }}</legend>
    <div :class="segmented ? 'fl-radio-segments' : 'fl-control-row'">
      <label v-for="opt in optionList(options)" :key="opt.value" class="fl-choice">
        <input
          v-model="model"
          type="radio"
          :name="name || id"
          :form="form"
          :value="opt.value"
          :disabled="opt.disabled"
        />
        <span>{{ opt.label }}</span>
      </label>
    </div>
  </fieldset>
</template>
