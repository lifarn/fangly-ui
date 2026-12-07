<script setup lang="ts">
import { computed } from 'vue';
import Popup from './Popup.vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{
  label?: string;
  title?: string;
  placement?: 'top' | 'bottom';
}>();
const label = computed(() => props.label ?? t('查看详情'));
const open = defineModel<boolean>({ default: false });
</script>
<template>
  <Popup v-model="open" :label="label" :placement="placement">
    <template #trigger>
      <slot name="trigger">{{ label }}</slot>
    </template>
    <template #default="{ close }">
      <div class="fl-float-content">
        <strong v-if="title">{{ title }}</strong>
        <slot :close="close" />
      </div>
    </template>
  </Popup>
</template>
