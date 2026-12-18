<template>
  <div class="category-tabs" role="group" aria-label="遊戲分類">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      :class="{ active: modelValue === tab.id }"
      :aria-pressed="modelValue === tab.id"
      @click="$emit('update:modelValue', tab.id)"
    >
      <span>{{ tab.label }}</span>
      <span v-if="counts" class="tab-count">{{ counts[tab.id] ?? 0 }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Category } from '../types'

defineProps<{
  tabs: Category[]
  modelValue: string
  counts?: Record<string, number>
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<style scoped>
.category-tabs {
  display: flex;
  gap: 10px;
  padding: 20px;
  background-color: var(--color-bg-bar);
  overflow-x: auto;
}

button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  background-color: var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  border-radius: 20px;
  color: #ccc;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.3s, color 0.3s, border-color 0.3s;
}

.tab-count {
  padding: 1px 6px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.12);
  font-size: 0.78rem;
  line-height: 1.3;
}

button.active .tab-count {
  background-color: rgba(0, 0, 0, 0.16);
}

button:hover {
  background-color: var(--color-border-strong);
  color: var(--color-text-primary);
}

button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

button.active {
  background-color: var(--color-accent);
  color: #000;
  border-color: var(--color-accent);
  font-weight: bold;
}
</style>
