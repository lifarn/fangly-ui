<script setup lang="ts">
import { computed, ref, watchPostEffect } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<File[]>({ default: () => [] });
const props = defineProps<{
  name?: string;
  form?: string;
  label?: string;
  multiple?: boolean;
  disabled?: boolean;
  accept?: string;
}>();
const label = computed(() => props.label ?? t('选择文件'));
const picker = ref<HTMLInputElement>();
watchPostEffect(() => {
  const input = picker.value;
  if (!input) return;
  const files = model.value;
  if (input.files?.length === files.length && files.every((file, index) => input.files?.[index] === file))
    return;
  const transfer = new DataTransfer();
  for (const file of files) transfer.items.add(file);
  input.files = transfer.files;
});
function select(event: Event) {
  const input = event.target as HTMLInputElement;
  model.value = Array.from(input.files ?? []);
}
</script>
<template>
  <div class="fl-control-row">
    <button type="button" class="fl-button" :disabled="disabled" @click="picker?.click()">
      {{ label }}
    </button>
    <input
      ref="picker"
      type="file"
      :name="name"
      :form="form"
      hidden
      :multiple="multiple"
      :accept="accept"
      :disabled="disabled"
      @change="select"
    />
    <output class="fl-control-hint">
      {{ model.map((file) => file.name).join(t('、')) || t('尚未选择文件') }}
    </output>
  </div>
</template>
