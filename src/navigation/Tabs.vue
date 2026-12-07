<script setup lang="ts">
import Choice from './Choice.vue';
import type { NavigationOption } from './options';
defineProps<{
  options: NavigationOption[];
  label?: string;
  variant?: 'line' | 'pill';
}>();
const model = defineModel<string>();
const emit = defineEmits<{ change: [value: string] }>();
</script>
<template>
  <Choice
    kind="tabs"
    v-model="model"
    :options="options"
    :label="label"
    :variant="variant"
    @change="emit('change', $event)"
  >
    <template #default="{ item }">
      <slot :item="item">{{ item.description }}</slot>
    </template>
  </Choice>
</template>
