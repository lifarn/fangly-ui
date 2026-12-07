<script setup lang="ts">
defineProps<{ items: { label: string; value: string | number }[] }>();
</script>

<template>
  <dl class="fl-display-descriptions">
    <div v-for="(item, index) in items" :key="index">
      <dt>{{ item.label }}</dt>
      <dd>
        <slot name="value" :item="item">{{ item.value }}</slot>
      </dd>
    </div>
  </dl>
</template>
