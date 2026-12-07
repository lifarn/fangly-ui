<script setup lang="ts">
import { computed, ref, useId, watchEffect } from 'vue';
import { normalize, type NavigationOption } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    options: NavigationOption[];
    kind: 'tabs' | 'segmented';
    variant?: 'line' | 'pill';
    label?: string;
  }>(),
  { variant: 'line' },
);
const model = defineModel<string>();
const emit = defineEmits<{ change: [value: string] }>();
const choices = computed(() => normalize(props.options));
const selected = computed(
  () =>
    choices.value.find((item) => item.value === model.value && !item.disabled) ??
    choices.value.find((item) => !item.disabled),
);
const el = ref<HTMLElement>();
watchEffect(() => {
  const value = selected.value?.value;
  if (value !== undefined && value !== model.value) model.value = value;
});
const id = useId();
function choose(value: string) {
  if (value === selected.value?.value) return;
  model.value = value;
  emit('change', value);
}
function move(e: KeyboardEvent, index: number) {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
  if (!keys.includes(e.key)) return;
  e.preventDefault();
  const enabled = choices.value.map((item, i) => (item.disabled ? -1 : i)).filter((i) => i >= 0);
  const pos = enabled.indexOf(index);
  const next =
    enabled[
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? enabled.length - 1
          : (pos + (e.key === keys[0] ? -1 : 1) + enabled.length) % enabled.length
    ];
  if (next === undefined) return;
  el.value?.querySelector<HTMLElement>('[data-index="' + next + '"]')?.focus();
  choose(choices.value[next].value);
}
</script>
<template>
  <div :class="['fl-choice', 'fl-choice--' + kind, 'fl-choice--' + variant]">
    <div
      ref="el"
      class="fl-choice-list"
      :role="kind === 'tabs' ? 'tablist' : 'radiogroup'"
      :aria-label="label || { tabs: t('标签页'), segmented: t('选择项目') }[kind]"
    >
      <template v-for="(item, i) in choices" :key="item.value">
        <button
          type="button"
          :id="id + '-tab-' + i"
          :data-index="i"
          :disabled="item.disabled"
          :class="{ 'is-selected': selected?.value === item.value }"
          :role="kind === 'tabs' ? 'tab' : 'radio'"
          :aria-selected="kind === 'tabs' ? selected?.value === item.value : undefined"
          :aria-checked="kind === 'segmented' ? selected?.value === item.value : undefined"
          :aria-controls="kind === 'tabs' ? id + '-panel' : undefined"
          :tabindex="selected?.value === item.value ? 0 : -1"
          @click="choose(item.value)"
          @keydown="move($event, i)"
        >
          {{ item.label }}
        </button>
      </template>
    </div>
    <div
      v-if="kind === 'tabs' && selected"
      role="tabpanel"
      :id="id + '-panel'"
      :aria-labelledby="id + '-tab-' + choices.indexOf(selected)"
      tabindex="0"
      class="fl-tab-body"
    >
      <slot :item="selected">{{ selected.description }}</slot>
    </div>
  </div>
</template>
