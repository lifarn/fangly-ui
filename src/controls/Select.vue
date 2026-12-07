<script setup lang="ts">
import FormValues from './FormValues.vue';
import { computed, ref } from 'vue';
import type FieldPopup from './FieldPopup.vue';
import { optionList, type Choice, type ControlOption } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<string | string[]>({ default: '' });
const props = defineProps<{
  options: Choice[];
  name?: string;
  form?: string;
  label?: string;
  placeholder?: string;
  multiple?: boolean;
  disabled?: boolean;
}>();
const placeholder = computed(() => props.placeholder ?? t('请选择'));
const list = computed(() => optionList(props.options));
const groups = computed(() => Array.from(new Set(list.value.map((opt) => opt.group || ''))));
const selection = computed(() => (Array.isArray(model.value) ? model.value : [model.value]));
const submitted = computed(() => {
  const values = props.multiple && !Array.isArray(model.value) && model.value === '' ? [] : selection.value;
  return values.filter((value) => !list.value.find((option) => option.value === value)?.disabled);
});
const display = computed(() =>
  list.value
    .filter((opt) => selection.value.includes(opt.value))
    .map((opt) => opt.label)
    .join(t('、')),
);
const popup = ref<InstanceType<typeof FieldPopup>>();
function pick(opt: ControlOption) {
  if (props.multiple) {
    const values = Array.isArray(model.value) ? model.value : [];
    model.value = values.includes(opt.value) ? values.filter((v) => v !== opt.value) : [...values, opt.value];
  } else {
    model.value = opt.value;
    popup.value?.close();
  }
}
function navigate(event: KeyboardEvent) {
  const options = Array.from(
    (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button:enabled'),
  );
  const i = options.indexOf(event.target as HTMLButtonElement);
  const indices: Record<string, number> = {
    ArrowDown: i + 1,
    ArrowUp: i - 1,
    Home: 0,
    End: options.length - 1,
  };
  if (!(event.key in indices) || !options.length) return;
  event.preventDefault();
  options[(indices[event.key] + options.length) % options.length].focus();
}
</script>
<template>
  <FieldPopup ref="popup" :label="label" :placeholder="placeholder" :disabled="disabled">
    <template #fields>
      <FormValues :values="submitted" :name="name" :form="form" :disabled="disabled" />
    </template>
    <template #value>{{ display || placeholder }}</template>
    <div
      role="listbox"
      :aria-label="label || placeholder"
      :aria-multiselectable="multiple || undefined"
      @keydown="navigate"
    >
      <div
        v-for="group in groups"
        :key="group"
        :role="group ? 'group' : undefined"
        :aria-label="group || undefined"
      >
        <small v-if="group" class="fl-option-group">{{ group }}</small>
        <button
          v-for="opt in list.filter((item) => (item.group || '') === group)"
          :key="opt.value"
          type="button"
          role="option"
          class="fl-option"
          :disabled="opt.disabled"
          :aria-selected="selection.includes(opt.value)"
          @click="pick(opt)"
        >
          {{ opt.label }}
        </button>
      </div>
      <small v-if="!list.length">{{ t('暂无选项') }}</small>
    </div>
  </FieldPopup>
</template>
