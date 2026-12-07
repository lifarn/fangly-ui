<script setup lang="ts">
import { ref, useId } from 'vue';
withDefaults(defineProps<{ content: string; placement?: 'top' | 'bottom' }>(), {
  placement: 'top',
});
const id = useId(),
  hover = ref(false),
  focused = ref(false),
  dismissed = ref(false);
</script>
<template>
  <span
    class="fl-tooltip"
    :class="{ 'fl-tooltip--bottom': placement === 'bottom' }"
    @mouseenter="
      hover = true;
      dismissed = false;
    "
    @mouseleave="hover = false"
    @focusin="
      focused = true;
      dismissed = false;
    "
    @focusout="focused = false"
    @keydown.esc="dismissed = true"
  >
    <span tabindex="0" :aria-describedby="id"><slot /></span>
    <span :id="id" role="tooltip" class="fl-tip-text" v-show="(hover || focused) && !dismissed">
      {{ content }}
    </span>
  </span>
</template>
