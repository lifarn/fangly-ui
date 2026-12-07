<script setup lang="ts">
import { computed, ref } from 'vue';
import FlScrollbar from '../navigation/Scrollbar.vue';
import { useFanglyLocale } from '../locale';
const { locale, t, formatDate, formatNumber } = useFanglyLocale();

const props = withDefaults(
  defineProps<{
    start: string;
    values: Readonly<Record<string, number | null>>;
    weeks?: number;
    max?: number;
    label?: string;
    unit?: string;
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    loading?: boolean;
    showLegend?: boolean;
  }>(),
  { weeks: 16, weekStartsOn: 1, showLegend: true },
);
const label = computed(() => props.label ?? t('活动热力图'));
const unit = computed(() => props.unit ?? t('次'));
const emit = defineEmits<{ select: [day: { date: string; value: number | null }] }>();
const dayMs = 86400000;
const hovered = ref<number>();
const focused = ref<number>();
const cursor = ref(0);
const grid = ref<HTMLElement>();
const days = computed(() => {
  const first = new Date(props.start + 'T00:00:00Z');
  if (!Number.isFinite(+first) || first.toISOString().slice(0, 10) !== props.start) return [];
  const weekStart = +first - ((first.getUTCDay() - props.weekStartsOn + 7) % 7) * dayMs;
  const weeks = Number.isFinite(props.weeks) ? Math.max(1, Math.min(53, Math.floor(props.weeks))) : 16;
  return Array.from({ length: weeks * 7 }, (_, i) => {
    const date = new Date(weekStart + dayMs * i).toISOString().slice(0, 10);
    const raw = props.values[date];
    const value = raw === null ? null : Number.isFinite(raw) && raw > 0 ? raw : 0;
    return { date, value };
  });
});
const ceiling = computed(() =>
  props.max && Number.isFinite(props.max) && props.max > 0
    ? props.max
    : Math.max(...days.value.map((day) => day.value ?? 0), 0),
);
function level(value: number | null) {
  if (value === null) return 'unknown';
  return value > 0 ? Math.min(4, Math.ceil((value / ceiling.value) * 4)) : 0;
}
function describe(day: { date: string; value: number | null }) {
  const date =
    locale.value === 'zh-CN'
      ? day.date
      : formatDate(new Date(day.date), {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        });
  const amount = day.value === null ? t('未采集') : formatNumber(day.value) + ' ' + unit.value;
  return date + ' · ' + amount;
}
const months = computed(() => {
  const labels: { column: number; text: string }[] = [];
  for (let i = 0; i < days.value.length; i += 7) {
    const month = days.value[i].date.slice(5, 7);
    if (i && month === days.value[i - 7].date.slice(5, 7)) continue;
    const column = i / 7 + 1;
    // Reserve two columns for the label when a month changes near the edge.
    if (labels.length && (column - labels[labels.length - 1].column < 2 || i + 7 === days.value.length))
      continue;
    labels.push({
      column,
      text: formatDate(new Date(days.value[i].date), { month: 'short', timeZone: 'UTC' }),
    });
  }
  return labels;
});
const detail = computed(() => days.value[hovered.value ?? focused.value ?? -1]);
function navigate(event: KeyboardEvent, index: number) {
  const offsets: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
  if (!(event.key in offsets)) return;
  event.preventDefault();
  const next = Math.max(0, Math.min(days.value.length - 1, index + offsets[event.key]));
  grid.value?.querySelectorAll('button')[next]?.focus();
}
</script>
<template>
  <figure class="fl-heatmap" :aria-busy="loading">
    <figcaption>{{ label }}</figcaption>
    <template v-if="days.length">
      <FlScrollbar horizontal height="none" :label="label" tabindex="-1">
        <div class="fl-heatmap-calendar">
          <div ref="grid" class="fl-heatmap-days" @pointerleave="hovered = undefined">
            <template v-if="loading">
              <i v-for="day in days" :key="day.date" class="fl-heatmap-dot" aria-hidden="true" />
            </template>
            <button
              v-for="(day, i) in loading ? [] : days"
              :key="day.date"
              type="button"
              class="fl-heatmap-dot"
              :data-level="level(day.value)"
              :aria-label="describe(day)"
              :tabindex="i === Math.min(cursor, days.length - 1) ? 0 : -1"
              @pointerenter="hovered = i"
              @focus="
                cursor = i;
                focused = i;
                hovered = undefined;
              "
              @blur="focused = undefined"
              @click="
                cursor = i;
                focused = i;
                emit('select', { ...day });
              "
              @keydown="navigate($event, i)"
            />
          </div>
          <div class="fl-heatmap-months" aria-hidden="true">
            <span v-for="month in months" :key="month.column" :style="{ gridColumn: month.column }">{{
              month.text
            }}</span>
          </div>
        </div>
      </FlScrollbar>
      <div class="fl-heatmap-footer">
        <span>{{
          loading ? t('正在载入活动…') : detail ? describe(detail) : t('每日活动（{0}）', unit)
        }}</span>
        <span v-if="showLegend" class="fl-heatmap-legend" :aria-label="t('数值强度从低到高')">
          {{ t('少') }}
          <i v-for="n in 5" :key="n" class="fl-heatmap-dot" :data-level="n - 1" aria-hidden="true" />
          {{ t('多') }}
        </span>
      </div>
    </template>
    <span v-else>{{ t('起始日期无效') }}</span>
  </figure>
</template>
