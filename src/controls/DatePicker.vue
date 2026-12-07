<script setup lang="ts">
import ButtonIcon from '../ButtonIcon.vue';
import { computed, ref } from 'vue';
import type FieldPopup from './FieldPopup.vue';
import { useFanglyLocale } from '../locale';
const { locale, t, formatDate } = useFanglyLocale();
const model = defineModel<string>({ default: '' });
const props = withDefaults(
  defineProps<{
    label?: string;
    name?: string;
    form?: string;
    placeholder?: string;
    type?: 'date' | 'month';
    min?: string;
    max?: string;
    disabled?: boolean;
  }>(),
  { type: 'date' },
);
const placeholder = computed(() => props.placeholder ?? t('请选择日期'));
function displayValue(value: string) {
  if (!value || locale.value === 'zh-CN') return value;
  const monthOnly = props.type === 'month';
  const date = new Date(value + (monthOnly ? '-01' : '') + 'T00:00:00Z');
  if (!Number.isFinite(+date)) return value;
  return formatDate(date, {
    year: 'numeric',
    month: 'short',
    day: monthOnly ? undefined : 'numeric',
    timeZone: 'UTC',
  });
}
const popup = ref<InstanceType<typeof FieldPopup>>();
const displayed = ref(new Date());
const year = computed(() => displayed.value.getFullYear());
const month = computed(() => displayed.value.getMonth());
const pad = (n: number) => String(n).padStart(2, '0');
function dateValue(date: Date) {
  const prefix = String(date.getFullYear()).padStart(4, '0') + '-' + pad(date.getMonth() + 1);
  return props.type === 'month' ? prefix : prefix + '-' + pad(date.getDate());
}
function outOfRange(value: string) {
  return !!((props.min && value < props.min) || (props.max && value > props.max));
}
function init() {
  let key = model.value || dateValue(new Date());
  if (props.min && key < props.min) key = props.min;
  if (props.max && key > props.max) key = props.max;
  const [y, m] = key.split('-').map(Number);
  displayed.value = new Date(y, m - 1, 1);
}
function move(step: number) {
  displayed.value = new Date(
    year.value + (props.type === 'month' ? step : 0),
    month.value + (props.type === 'date' ? step : 0),
    1,
  );
}
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, i) => formatDate(new Date(2024, 0, i + 1), { weekday: 'short' })),
);
const leading = computed(() => (new Date(year.value, month.value, 1).getDay() + 6) % 7);
const cells = computed(() => {
  const monthOnly = props.type === 'month';
  const count = monthOnly ? 12 : new Date(year.value, month.value + 1, 0).getDate();
  return Array.from({ length: count }, (_, i) => ({
    label: monthOnly ? formatDate(new Date(year.value, i, 1), { month: 'short' }) : String(i + 1),
    value: dateValue(new Date(year.value, monthOnly ? i : month.value, monthOnly ? 1 : i + 1)),
  }));
});
function pick(value: string) {
  model.value = value;
  popup.value?.close();
}
function navigate(event: KeyboardEvent) {
  const buttons = Array.from(
    (event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button'),
  );
  const index = buttons.indexOf(event.target as HTMLButtonElement);
  const stride = props.type === 'month' ? 3 : 7;
  const delta: Record<string, number> = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -stride,
    ArrowDown: stride,
  };
  if (!(event.key in delta)) return;
  event.preventDefault();
  const next = buttons[index + delta[event.key]];
  if (next && !next.disabled) next.focus();
}
</script>
<template>
  <FieldPopup
    ref="popup"
    calendar
    :label="label"
    :placeholder="placeholder"
    :disabled="disabled"
    @opening="init"
  >
    <template #fields>
      <input v-if="name" type="hidden" :name="name" :form="form" :value="model" :disabled="disabled" />
    </template>
    <template #value>{{ displayValue(model) || placeholder }}</template>
    <div class="fl-calendar-head">
      <button
        type="button"
        class="fl-calendar-nav"
        :aria-label="type === 'month' ? t('上一年') : t('上个月')"
        @click="move(-1)"
      >
        <ButtonIcon name="previous" />
      </button>
      <strong>
        {{ formatDate(displayed, { year: 'numeric', month: type === 'date' ? 'long' : undefined }) }}
      </strong>
      <button
        type="button"
        class="fl-calendar-nav"
        :aria-label="type === 'month' ? t('下一年') : t('下个月')"
        @click="move(1)"
      >
        <ButtonIcon name="next" />
      </button>
    </div>
    <div class="fl-calendar-grid" :data-months="type === 'month'" @keydown="navigate">
      <template v-if="type === 'date'">
        <small v-for="day in weekdays" :key="day">{{ day }}</small>
        <span v-for="space in leading" :key="space"></span>
      </template>
      <button
        v-for="cell in cells"
        :key="cell.value"
        type="button"
        :aria-label="displayValue(cell.value)"
        :disabled="outOfRange(cell.value)"
        :aria-pressed="model === cell.value"
        @click="pick(cell.value)"
      >
        {{ cell.label }}
      </button>
    </div>
    <div class="fl-calendar-foot">
      <button type="button" @click="pick('')">{{ t('清除') }}</button>
      <button
        type="button"
        :disabled="outOfRange(dateValue(new Date()))"
        @click="pick(dateValue(new Date()))"
      >
        {{ type === 'month' ? t('本月') : t('今天') }}
      </button>
    </div>
  </FieldPopup>
</template>
