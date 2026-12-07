<script setup lang="ts">
import { computed } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{
  columns: { key: string; label: string }[];
  rows: Record<string, unknown>[];
  caption?: string;
  striped?: boolean;
  emptyText?: string;
  rowKey?: string;
}>();
const emptyText = computed(() => props.emptyText ?? t('暂无数据'));
</script>

<template>
  <div class="fl-table-wrap fl-scroll-surface">
    <table class="fl-table" :class="{ 'fl-table-striped': striped }">
      <caption v-if="caption">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key" scope="col">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, index) in rows" :key="rowKey ? String(row[rowKey]) : index">
          <td v-for="column in columns" :key="column.key">
            <slot name="cell" :row="row" :column="column" :value="row[column.key]">
              {{ row[column.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td class="fl-table-empty" :colspan="columns.length || 1">{{ emptyText }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
