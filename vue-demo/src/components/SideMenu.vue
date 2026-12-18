<template>
  <aside id="side-menu" class="side-menu" aria-label="側邊導覽">
    <ul>
      <li v-for="item in menuItems" :key="item.id">
        <button
          type="button"
          class="side-button"
          :aria-current="activeSection === item.id ? 'page' : undefined"
          @click="selectItem(item.id)"
        >
          {{ item.label }}
        </button>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { SIDE_MENU_ITEMS } from '../data/sections'
import type { SectionId } from '../types'

defineProps<{
  activeSection: SectionId
}>()

const emit = defineEmits<{
  select: [section: SectionId]
}>()

const menuItems = SIDE_MENU_ITEMS

function selectItem(section: SectionId) {
  emit('select', section)
}
</script>

<style scoped>
.side-menu {
  width: 212px;
  background-color: var(--color-bg-sidebar);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-right: 1px solid var(--color-border-subtle);
  padding: 16px 10px;
  height: 100%;
  flex-shrink: 0;
}

.side-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.side-menu li {
  border-bottom: none;
}

.side-button {
  display: block;
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  border-left: 3px solid transparent;
  border-radius: 8px;
  padding: 12px 16px;
  color: var(--color-text-muted);
  font-size: 0.96rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.side-button:hover {
  background-color: rgba(0, 229, 255, 0.08);
  border-color: var(--color-border-subtle);
  color: var(--color-text-primary);
}

.side-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.side-button[aria-current="page"] {
  background: linear-gradient(90deg, rgba(0, 229, 255, 0.16) 0%, rgba(99, 102, 241, 0.08) 100%);
  border-color: var(--color-border-default);
  border-left-color: var(--color-accent);
  color: var(--color-accent);
  box-shadow: inset 3px 0 12px rgba(0, 229, 255, 0.22);
}
</style>
