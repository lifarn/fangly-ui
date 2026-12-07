<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<string[]>({ default: () => [] });
const props = withDefaults(
  defineProps<{
    label?: string;
    name?: string;
    form?: string;
    addLabel?: string;
    placeholder?: string;
    min?: number;
    max?: number;
    disabled?: boolean;
  }>(),
  { min: 0 },
);
const label = computed(() => props.label ?? t('条目'));
const addLabel = computed(() => props.addLabel ?? t('添加一项'));
const root = ref<HTMLElement>();
const addButton = ref<HTMLButtonElement>();
function edit(index: number, event: Event) {
  const next = [...model.value];
  next[index] = (event.target as HTMLInputElement).value;
  model.value = next;
}
async function add() {
  model.value = [...model.value, ''];
  await nextTick();
  root.value?.querySelectorAll('input')[model.value.length - 1]?.focus();
}
async function remove(index: number) {
  model.value = model.value.filter((_, i) => i !== index);
  await nextTick();
  const next = root.value?.querySelectorAll('input')[Math.min(index, model.value.length - 1)];
  (next || addButton.value)?.focus();
}
</script>
<template>
  <div ref="root" class="fl-field">
    <div v-for="(item, i) in model" :key="i" class="fl-repeat-row">
      <label>
        <span>{{ label }} {{ i + 1 }}</span>
        <input
          class="fl-text-control"
          :name="name"
          :form="form"
          :value="item"
          :placeholder="placeholder"
          :disabled="disabled"
          @input="edit(i, $event)"
        />
      </label>
      <button
        type="button"
        class="fl-button"
        :aria-label="t('移除{0}{1}', label, i + 1)"
        :disabled="disabled || model.length <= min"
        @click="remove(i)"
      >
        {{ t('移除') }}
      </button>
    </div>
    <button
      ref="addButton"
      type="button"
      class="fl-button fl-self-start"
      data-variant="dashed"
      :disabled="disabled || (max !== undefined && model.length >= max)"
      @click="add"
    >
      ＋ {{ addLabel }}
    </button>
  </div>
</template>
