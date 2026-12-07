<script setup lang="ts">
import type { TreeNode } from './types';
defineProps<{ node: TreeNode; selectable?: boolean; selected: string[] }>();
defineEmits<{ toggle: [key: string] }>();
</script>

<template>
  <li>
    <details v-if="node.children?.length" :open="node.expanded">
      <summary>{{ node.label }}</summary>
      <ul>
        <TreeBranch
          v-for="child in node.children"
          :key="child.key"
          :node="child"
          :selectable="selectable"
          :selected="selected"
          @toggle="$emit('toggle', $event)"
        />
      </ul>
    </details>
    <label v-else-if="selectable">
      <input type="checkbox" :checked="selected.includes(node.key)" @change="$emit('toggle', node.key)" />
      {{ node.label }}
    </label>
    <span v-else>{{ node.label }}</span>
  </li>
</template>
