<script setup lang="ts">
import { computed } from 'vue';
import Popup from './Popup.vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = defineProps<{
  label?: string;
  title: string;
  confirmText?: string;
  cancelText?: string;
}>();
const label = computed(() => props.label ?? t('删除'));
const confirmText = computed(() => props.confirmText ?? t('确认'));
const cancelText = computed(() => props.cancelText ?? t('取消'));
const open = defineModel<boolean>({ default: false });
const emit = defineEmits<{ confirm: []; cancel: [] }>();
</script>
<template>
  <Popup v-model="open" :label="label">
    <template #default="{ close }">
      <div class="fl-float-content">
        <strong>{{ title }}</strong>
        <slot />
        <footer class="fl-actions">
          <button
            type="button"
            class="fl-nav-button"
            @click="
              close();
              emit('cancel');
            "
          >
            {{ cancelText }}
          </button>
          <button
            type="button"
            class="fl-nav-button fl-nav-primary"
            @click="
              close();
              emit('confirm');
            "
          >
            {{ confirmText }}
          </button>
        </footer>
      </div>
    </template>
  </Popup>
</template>
