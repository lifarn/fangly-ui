<script setup lang="ts">
import { computed, useId } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<number>({ default: 0 });
const props = withDefaults(
  defineProps<{
    name?: string;
    form?: string;
    label?: string;
    max?: number;
    readonly?: boolean;
    disabled?: boolean;
  }>(),
  {
    max: 5,
  },
);
const label = computed(() => props.label ?? t('评分'));
const id = useId();
</script>
<template>
  <fieldset class="fl-choices fl-rating" :disabled="disabled">
    <legend>{{ label }}</legend>
    <input
      v-if="name && readonly && model > 0 && model <= max"
      type="hidden"
      :name="name"
      :form="form"
      :value="model"
    />
    <label v-for="n in max" :key="n" :data-filled="n <= model">
      <input
        v-model="model"
        type="radio"
        :disabled="readonly"
        :name="name || id"
        :form="form"
        :value="n"
        :aria-label="t('{0} 星', n)"
      />
      <span aria-hidden="true">★</span>
    </label>
  </fieldset>
</template>
