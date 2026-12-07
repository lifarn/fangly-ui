<script setup lang="ts">
defineProps<{ items: { time: string; title: string; description?: string }[] }>();
</script>

<template>
  <ol class="fl-display-timeline">
    <li v-for="(item, index) in items" :key="index">
      <small>{{ item.time }}</small>
      <strong>{{ item.title }}</strong>
      <p v-if="item.description">{{ item.description }}</p>
    </li>
  </ol>
</template>
