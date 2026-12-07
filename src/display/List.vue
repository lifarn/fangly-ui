<script setup lang="ts">
defineProps<{ items: { title: string; meta?: string }[] }>();
</script>

<template>
  <ul class="fl-display-list">
    <li v-for="(item, index) in items" :key="index">
      <slot name="item" :item="item" :index="index">
        <strong>{{ item.title }}</strong>
        <small v-if="item.meta">{{ item.meta }}</small>
      </slot>
    </li>
  </ul>
</template>
