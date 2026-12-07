<script setup lang="ts">
import { ref, useId } from 'vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
defineOptions({ inheritAttrs: false });
const model = defineModel<string>({ default: '' });
withDefaults(
  defineProps<{
    label?: string;
    type?: 'text' | 'password' | 'email' | 'url' | 'tel' | 'search';
    size?: 'small' | 'medium' | 'large';
    round?: boolean;
    error?: string;
    revealable?: boolean;
  }>(),
  { type: 'text', size: 'medium' },
);
const revealed = ref(false);
const id = useId();
</script>
<template>
  <div class="fl-field">
    <label v-if="label" :for="String($attrs.id || id)">{{ label }}</label>
    <div class="fl-input-shell" :data-size="size" :data-round="round" :data-invalid="!!error">
      <span v-if="$slots.prefix"><slot name="prefix" /></span>
      <input
        v-bind="$attrs"
        :id="String($attrs.id || id)"
        v-model="model"
        :type="type === 'password' && revealed ? 'text' : type"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="
          [$attrs['aria-describedby'], error && id + '-error'].filter(Boolean).join(' ') || undefined
        "
      />
      <span v-if="$slots.suffix"><slot name="suffix" /></span>
      <button
        v-if="type === 'password' && revealable"
        class="fl-control-link"
        type="button"
        :disabled="$attrs.disabled === '' || !!$attrs.disabled"
        :aria-pressed="revealed"
        @click="revealed = !revealed"
      >
        {{ revealed ? t('隐藏') : t('显示') }}
      </button>
    </div>
    <small v-if="error" :id="id + '-error'" class="fl-field-error">{{ error }}</small>
  </div>
</template>
