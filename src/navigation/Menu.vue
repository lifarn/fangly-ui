<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import { normalize, type NavigationItem } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
type MenuOption = string | (NavigationItem & { children?: (string | NavigationItem)[] });
const props = defineProps<{
  options: MenuOption[];
  label?: string;
  title?: string;
  horizontal?: boolean;
}>();
const model = defineModel<string>();
const emit = defineEmits<{ change: [value: string] }>();
const nav = ref<HTMLElement>();
const rows = computed(() =>
  props.options.map((option) => {
    const item = normalize([option])[0];
    return {
      ...item,
      children: typeof option === 'object' && option.children ? normalize(option.children) : undefined,
    };
  }),
);
const selected = computed(() => {
  const leaves = rows.value.flatMap((row) => row.children ?? [row]).filter((item) => !item.disabled);
  return leaves.find((item) => item.value === model.value)?.value ?? leaves[0]?.value;
});
watchEffect(() => {
  const value = selected.value;
  if (value !== undefined && value !== model.value) model.value = value;
});
function choose(item: NavigationItem) {
  if (selected.value !== item.value) {
    model.value = item.value;
    emit('change', item.value);
  }
}
function move(event: KeyboardEvent) {
  const keys = props.horizontal ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
  if (![...keys, 'Home', 'End'].includes(event.key) || !nav.value) return;
  const controls = Array.from(nav.value.querySelectorAll<HTMLElement>('button:enabled,summary')).filter(
    (el) => el.getClientRects().length > 0,
  );
  if (!controls.length) return;
  event.preventDefault();
  const pos = controls.indexOf(event.target as HTMLElement);
  const next =
    event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? controls.length - 1
        : (pos + (event.key === keys[0] ? -1 : 1) + controls.length) % controls.length;
  controls[next].focus();
}
</script>
<template>
  <nav
    ref="nav"
    :aria-label="label || title || t('导航菜单')"
    class="fl-work-menu"
    :class="{ 'fl-work-menu--horizontal': horizontal }"
    @keydown="move"
  >
    <b v-if="title" class="fl-menu-title">{{ title }}</b>
    <template v-for="(row, i) in rows" :key="row.value">
      <small v-if="!horizontal && row.group && row.group !== rows[i - 1]?.group" class="fl-menu-group">
        {{ row.group }}
      </small>
      <details v-if="row.children && !horizontal" open>
        <summary>{{ row.label }}</summary>
        <button
          v-for="item in row.children"
          :key="item.value"
          type="button"
          :disabled="item.disabled"
          :aria-current="selected === item.value ? 'page' : undefined"
          @click="choose(item)"
        >
          {{ item.label }}
        </button>
      </details>
      <template v-else>
        <button
          v-for="item in row.children ?? [row]"
          :key="item.value"
          type="button"
          :disabled="item.disabled"
          :aria-current="selected === item.value ? 'page' : undefined"
          @click="choose(item)"
        >
          {{ item.label }}
        </button>
      </template>
    </template>
  </nav>
</template>
