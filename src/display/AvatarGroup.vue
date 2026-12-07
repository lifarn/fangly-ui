<script setup lang="ts">
import { computed, ref } from 'vue';
import Avatar from './Avatar.vue';
import { useFanglyLocale } from '../locale';
const { t } = useFanglyLocale();
const props = withDefaults(
  defineProps<{ members: { name: string; src?: string }[]; max?: number; size?: number }>(),
  { max: 5, size: 36 },
);
const limit = computed(() => Math.max(0, Math.floor(props.max)));
const open = ref(false);
function onFocusOut(event: FocusEvent) {
  if (
    !(event.relatedTarget instanceof Node) ||
    !(event.currentTarget as HTMLElement).contains(event.relatedTarget)
  )
    open.value = false;
}
</script>

<template>
  <div class="fl-display-avatars" @keydown.esc="open = false" @focusout="onFocusOut">
    <Avatar v-for="(person, index) in members.slice(0, limit)" :key="index" v-bind="person" :size="size" />
    <button
      v-if="members.length > limit"
      class="fl-display-avatar"
      type="button"
      :aria-expanded="open"
      :style="{ width: size + 'px', height: size + 'px' }"
      :aria-label="t('查看另外 {0} 位成员', members.length - limit)"
      @click="open = !open"
    >
      +{{ members.length - limit }}
    </button>
    <ul v-if="open && members.length > limit" class="fl-avatar-panel">
      <li v-for="(person, index) in members.slice(limit)" :key="index">
        <Avatar v-bind="person" :size="24" />
        {{ person.name }}
      </li>
    </ul>
  </div>
</template>
