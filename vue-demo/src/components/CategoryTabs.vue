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
  padding: 16px 20px 12px;
  background-color: transparent;
  overflow-x: auto;
}

button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  background-color: var(--color-bg-control);
  border: 1px solid var(--color-border-subtle);
  border-radius: 999px;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s, transform 0.15s;
}

.tab-count {
  font-family: var(--font-display);
  padding: 1px 7px;
  border-radius: 999px;
  background-color: rgba(0, 229, 255, 0.12);
  color: var(--color-accent);
  font-size: 0.72rem;
  line-height: 1.4;
}

button.active .tab-count {
  background-color: rgba(4, 16, 29, 0.22);
  color: var(--color-accent-contrast);
}

button:hover {
  background-color: var(--color-bg-elevated);
  border-color: var(--color-border-strong);
  color: var(--color-text-primary);
  box-shadow: var(--glow-accent);
}

button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

button.active {
  background: var(--gradient-accent);
  color: var(--color-accent-contrast);
  border-color: transparent;
  font-weight: 700;
  box-shadow: var(--glow-accent);
}
</style>
