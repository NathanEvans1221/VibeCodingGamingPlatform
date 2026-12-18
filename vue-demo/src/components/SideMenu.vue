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
  width: 200px;
  background-color: var(--color-bg-sidebar);
  padding: 20px 0;
  height: 100%;
  flex-shrink: 0;
}

.side-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.side-menu li {
  border-bottom: 1px solid var(--color-bg-elevated);
}

.side-button {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-left: 4px solid transparent;
  padding: 15px 20px;
  color: var(--color-text-muted);
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
}

.side-button:hover {
  background-color: #2b2b2b;
  color: var(--color-text-primary);
}

.side-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.side-button[aria-current="page"] {
  background-color: var(--color-bg-elevated);
  color: var(--color-accent);
  border-left-color: var(--color-accent);
}
</style>
