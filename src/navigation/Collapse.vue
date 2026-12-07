<script setup lang="ts">
import { useId } from 'vue';
defineProps<{
  items: {
    title: string;
    value: string;
    content?: string;
    disabled?: boolean;
  }[];
  accordion?: boolean;
}>();
const model = defineModel<string[]>({ default: () => [] });
const emit = defineEmits<{ change: [values: string[]] }>();
const id = useId();
function toggle(value: string, accordion: boolean) {
  const next = model.value.includes(value)
    ? model.value.filter((v) => v !== value)
    : accordion
      ? [value]
      : [...model.value, value];
  model.value = next;
  emit('change', next);
}
</script>
<template>
  <div class="fl-collapse">
    <section v-for="(item, i) in items" :key="item.value">
      <button
        class="fl-collapse-trigger"
        type="button"
        :aria-expanded="model.includes(item.value)"
        :aria-controls="id + i"
        :disabled="item.disabled"
        @click="toggle(item.value, !!accordion)"
      >
        {{ item.title }}
        <span class="fl-chevron" :class="{ 'is-expanded': model.includes(item.value) }"></span>
      </button>
      <div v-show="model.includes(item.value)" :id="id + i" class="fl-collapse-body">
        <slot :item="item">{{ item.content }}</slot>
      </div>
    </section>
  </div>
</template>
