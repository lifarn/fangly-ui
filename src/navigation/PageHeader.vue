<script setup lang="ts">
defineProps<{ title: string; description?: string; backLabel?: string }>();
const emit = defineEmits<{ back: [] }>();
</script>
<template>
  <header class="fl-page-header">
    <button v-if="backLabel" type="button" class="fl-page-back" @click="emit('back')">
      <i class="fl-arrow fl-arrow--left" />
      {{ backLabel }}
    </button>
    <div>
      <h2>{{ title }}</h2>
      <slot name="extra" />
    </div>
    <p v-if="description">{{ description }}</p>
  </header>
</template>
