<script setup lang="ts">
import FormValues from './FormValues.vue';
import ButtonIcon from '../ButtonIcon.vue';
import { computed, ref } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<string[]>({ default: () => [] });
const props = defineProps<{
  name?: string;
  form?: string;
  label?: string;
  placeholder?: string;
  max?: number;
  disabled?: boolean;
}>();
const label = computed(() => props.label ?? t('标签'));
const placeholder = computed(() => props.placeholder ?? t('输入后按 Enter'));
const draft = ref('');
const message = ref<() => string>();
const input = ref<HTMLInputElement>();
function add(event: KeyboardEvent) {
  if (event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  const tag = draft.value.trim();
  if (!tag) return;
  if (model.value.includes(tag)) {
    message.value = () => t('已存在相同标签');
    return;
  }
  if (props.max !== undefined && model.value.length >= props.max) {
    message.value = () => t('标签数量已达上限');
    return;
  }
  model.value = [...model.value, tag];
  draft.value = '';
  message.value = () => t('已添加 {0}', tag);
}
function remove(i: number) {
  const tag = model.value[i];
  message.value = () => t('已移除 {0}', tag);
  model.value = model.value.filter((_, index) => index !== i);
  input.value?.focus();
}
</script>
<template>
  <div class="fl-field">
    <FormValues :values="model" :name="name" :form="form" :disabled="disabled" />
    <div v-if="model.length" class="fl-control-row">
      <span v-for="(tag, i) in model" :key="i" class="fl-edit-tag">
        {{ tag }}
        <button type="button" :disabled="disabled" :aria-label="t('移除 {0}', tag)" @click="remove(i)">
          <ButtonIcon name="close" />
        </button>
      </span>
    </div>
    <label class="fl-field">
      {{ label }}
      <input
        ref="input"
        v-model="draft"
        class="fl-text-control"
        :disabled="disabled"
        :placeholder="placeholder"
        @keydown.enter="add"
      />
    </label>
    <small v-if="message" role="status">{{ message() }}</small>
  </div>
</template>
