<script setup lang="ts">
import Choice from './Choice.vue';
import type { NavigationOption } from './options';
defineProps<{ options: NavigationOption[]; label?: string }>();
const model = defineModel<string>();
const emit = defineEmits<{ change: [value: string] }>();
</script>
<template>
  <Choice
    kind="segmented"
    v-model="model"
    :options="options"
    :label="label"
    @change="emit('change', $event)"
  ></Choice>
</template>
