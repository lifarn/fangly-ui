<script setup lang="ts">
import FormValues from './FormValues.vue';
import { computed } from 'vue';
import FlSelect from './Select.vue';
import type { CascadeOption } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<string[]>({ default: () => [] });
const props = withDefaults(
  defineProps<{
    options: CascadeOption[];
    name?: string;
    form?: string;
    labels?: string[];
    disabled?: boolean;
  }>(),
  { labels: () => [] },
);
const levels = computed(() => {
  const levels: CascadeOption[][] = [];
  let current: CascadeOption[] | undefined = props.options;
  for (const value of [...model.value, undefined]) {
    if (!current?.length) break;
    levels.push(current);
    current = current.find((opt) => opt.value === value)?.children;
  }
  return levels;
});
const path = computed(() =>
  levels.value
    .map((options, index) => options.find((opt) => opt.value === model.value[index])?.label)
    .filter(Boolean),
);
function update(index: number, value: string | string[]) {
  if (Array.isArray(value)) return;
  model.value = [...model.value.slice(0, index), ...(value ? [value] : [])];
}
</script>
<template>
  <div class="fl-field">
    <FormValues :values="model" :name="name" :form="form" :disabled="disabled" />
    <div class="fl-cascade-levels">
      <FlSelect
        v-for="(level, i) in levels"
        :key="i"
        :label="labels[i] || t('第 {0} 级', i + 1)"
        :model-value="model[i] || ''"
        :options="[{ label: t('请选择'), value: '' }, ...level]"
        :disabled="disabled"
        @update:model-value="update(i, $event)"
      />
    </div>
    <output v-if="path.length">{{ path.join(' / ') }}</output>
  </div>
</template>
