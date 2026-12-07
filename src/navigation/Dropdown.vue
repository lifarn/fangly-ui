<script setup lang="ts">
import { computed } from 'vue';
import Popup from './Popup.vue';
import { normalize, type NavigationOption } from './options';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{ label?: string; options: NavigationOption[] }>();
const label = computed(() => props.label ?? t('更多操作'));
const open = defineModel<boolean>({ default: false });
const emit = defineEmits<{ select: [value: string] }>();
function move(e: KeyboardEvent) {
  const buttons = Array.from(
    (e.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>('button:enabled'),
  );
  const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
  const key = e.key;
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key) || !buttons.length) return;
  e.preventDefault();
  buttons[
    key === 'Home'
      ? 0
      : key === 'End'
        ? buttons.length - 1
        : (i + (key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length
  ].focus();
}
</script>
<template>
  <Popup v-model="open" :label="label" role="menu">
    <template #trigger>
      <slot name="trigger">
        {{ label }}
        <i class="fl-chevron" />
      </slot>
    </template>
    <template #default="{ close }">
      <div class="fl-dropdown-list" @keydown="move">
        <button
          v-for="item in normalize(options)"
          :key="item.value"
          type="button"
          role="menuitem"
          :disabled="item.disabled"
          @click="
            emit('select', item.value);
            close();
          "
        >
          {{ item.label }}
        </button>
      </div>
    </template>
  </Popup>
</template>
