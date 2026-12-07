<script setup lang="ts">
defineProps<{ name?: string; form?: string; disabled?: boolean; values: string[] }>();
</script>
<template>
  <template v-if="name">
    <input
      v-for="(value, i) in values"
      :key="i"
      type="hidden"
      :name="name"
      :form="form"
      :value="value"
      :disabled="disabled"
    />
  </template>
</template>
