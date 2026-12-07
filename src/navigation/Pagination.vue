<script setup lang="ts">
import ButtonIcon from '../ButtonIcon.vue';
import { computed, watchEffect } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{
    total: number;
    pageSize?: number;
    simple?: boolean;
    label?: string;
  }>(),
  { pageSize: 10 },
);
const label = computed(() => props.label ?? t('分页'));
const model = defineModel<number>({ default: 1 });
const emit = defineEmits<{ change: [page: number] }>();
const pages = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))));
const current = computed(() => Math.min(pages.value, Math.max(1, Math.floor(model.value) || 1)));
watchEffect(() => {
  if (model.value !== current.value) model.value = current.value;
});
const visible = computed(() =>
  [...new Set([1, current.value - 1, current.value, current.value + 1, pages.value])]
    .filter((n) => n >= 1 && n <= pages.value)
    .sort((a, b) => a - b),
);
function go(n: number) {
  model.value = n;
  emit('change', n);
}
</script>
<template>
  <nav class="fl-pages" :aria-label="label">
    <button type="button" :aria-label="t('上一页')" :disabled="current <= 1" @click="go(current - 1)">
      <ButtonIcon name="previous" />
    </button>
    <span v-if="simple">{{ current }} / {{ pages }}</span>
    <template v-else v-for="(n, i) in visible" :key="n">
      <span v-if="i > 0 && n - visible[i - 1] > 1">…</span>
      <button
        type="button"
        :aria-label="t('第 {0} 页', n)"
        :aria-current="current === n ? 'page' : undefined"
        @click="go(n)"
      >
        {{ n }}
      </button>
    </template>
    <button type="button" :aria-label="t('下一页')" :disabled="current >= pages" @click="go(current + 1)">
      <ButtonIcon name="next" />
    </button>
  </nav>
</template>
