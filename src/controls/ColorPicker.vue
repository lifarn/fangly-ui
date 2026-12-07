<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const model = defineModel<string>({ default: '#474747' });
const props = defineProps<{
  name?: string;
  form?: string;
  label?: string;
  presets?: string[];
  disabled?: boolean;
}>();
const label = computed(() => props.label ?? t('选择颜色'));
</script>
<template>
  <div class="fl-field">
    <label class="fl-field">
      {{ label }}
      <input :name="name" :form="form" v-model="model" class="fl-color" type="color" :disabled="disabled" />
    </label>
    <div class="fl-control-row">
      <button
        v-for="color in presets"
        :key="color"
        type="button"
        class="fl-swatch"
        :style="{ backgroundColor: color }"
        :disabled="disabled"
        :aria-label="t('选择 {0}', color)"
        :aria-pressed="model.toLowerCase() === color.toLowerCase()"
        @click="model = color"
      ></button>
      <output>{{ model }}</output>
    </div>
  </div>
</template>
