<script setup lang="ts">
import FormValues from './FormValues.vue';
import ButtonIcon from '../ButtonIcon.vue';
import { computed, ref } from 'vue';
import { optionList, type Choice } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<string[]>({ default: () => [] });
const props = defineProps<{
  options: Choice[];
  name?: string;
  form?: string;
  sourceLabel?: string;
  targetLabel?: string;
  disabled?: boolean;
}>();
const sourceLabel = computed(() => props.sourceLabel ?? t('可添加'));
const targetLabel = computed(() => props.targetLabel ?? t('已选择'));
const marked = ref<string[]>([]);
const list = computed(() => optionList(props.options));
const columns = computed(() => [
  list.value.filter((o) => !model.value.includes(o.value)),
  list.value.filter((o) => model.value.includes(o.value)),
]);
function selected(column: number) {
  return columns.value[column]
    .filter((o) => !o.disabled && marked.value.includes(o.value))
    .map((o) => o.value);
}
function move(from: number) {
  const values = selected(from);
  model.value = from === 0 ? [...model.value, ...values] : model.value.filter((v) => !values.includes(v));
  marked.value = marked.value.filter((v) => !values.includes(v));
}
</script>
<template>
  <div class="fl-transfer">
    <FormValues :values="model" :name="name" :form="form" :disabled="disabled" />
    <template v-for="(column, i) in columns" :key="i">
      <div v-if="i === 1" class="fl-transfer-actions">
        <button
          class="fl-button"
          type="button"
          :aria-label="t('添加所选项')"
          :title="t('添加所选项')"
          :disabled="disabled || !selected(0).length"
          @click="move(0)"
        >
          <ButtonIcon name="next" />
        </button>
        <button
          class="fl-button"
          type="button"
          :aria-label="t('移回所选项')"
          :title="t('移回所选项')"
          :disabled="disabled || !selected(1).length"
          @click="move(1)"
        >
          <ButtonIcon name="previous" />
        </button>
      </div>
      <fieldset class="fl-scroll-surface" :disabled="disabled">
        <legend>{{ i === 0 ? sourceLabel : targetLabel }}</legend>
        <label v-for="opt in column" :key="opt.value" class="fl-choice">
          <input v-model="marked" type="checkbox" :value="opt.value" :disabled="opt.disabled" />
          {{ opt.label }}
        </label>
      </fieldset>
    </template>
  </div>
</template>
