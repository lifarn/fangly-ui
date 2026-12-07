<script setup lang="ts">
import ButtonIcon from '../ButtonIcon.vue';
import { computed, ref } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{ items: { title: string; description?: string }[]; label?: string }>();
const emit = defineEmits<{ change: [index: number] }>();
const position = ref(0);
const index = computed(() => Math.max(0, Math.min(position.value, props.items.length - 1)));
function move(step: number) {
  const count = props.items.length;
  if (count < 2) return;
  position.value = (index.value + step + count) % count;
  emit('change', position.value);
}
</script>

<template>
  <section
    class="fl-display-carousel"
    :aria-label="label || t('轮播')"
    :aria-roledescription="t('轮播')"
    @keydown.left.prevent="move(-1)"
    @keydown.right.prevent="move(1)"
  >
    <div v-if="items[index]" class="fl-carousel-slide">
      <slot name="slide" :item="items[index]" :index="index">
        <strong>{{ items[index]?.title }}</strong>
        <p>{{ items[index]?.description }}</p>
      </slot>
    </div>
    <div class="fl-carousel-controls">
      <button
        type="button"
        class="fl-display-button"
        :aria-label="t('上一张')"
        :disabled="items.length < 2"
        @click="move(-1)"
      >
        <ButtonIcon name="previous" />
      </button>
      <output aria-live="polite">{{ items.length ? index + 1 : 0 }} / {{ items.length }}</output>
      <button
        type="button"
        class="fl-display-button"
        :aria-label="t('下一张')"
        :disabled="items.length < 2"
        @click="move(1)"
      >
        <ButtonIcon name="next" />
      </button>
    </div>
  </section>
</template>
