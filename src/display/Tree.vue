<script setup lang="ts">
import TreeBranch from './TreeBranch.vue';
import type { TreeNode } from './types';
defineProps<{ nodes: TreeNode[]; selectable?: boolean }>();
const selected = defineModel<string[]>({ default: () => [] });
function toggle(key: string) {
  selected.value = selected.value.includes(key)
    ? selected.value.filter((item) => item !== key)
    : [...selected.value, key];
}
</script>

<template>
  <ul class="fl-display-tree">
    <TreeBranch
      v-for="node in nodes"
      :key="node.key"
      :node="node"
      :selectable="selectable"
      :selected="selected"
      @toggle="toggle"
    />
  </ul>
</template>
