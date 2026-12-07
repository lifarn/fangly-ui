<script setup lang="ts">
import { length } from './options';
withDefaults(defineProps<{ offset?: number | string; position?: 'top' | 'bottom' }>(), {
  offset: 0,
  position: 'top',
});
</script>
<template>
  <div class="fl-affix" :style="{ [position]: length(offset) }"><slot /></div>
</template>
