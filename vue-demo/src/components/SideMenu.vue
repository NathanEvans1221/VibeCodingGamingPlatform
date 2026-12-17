<template>
  <aside id="side-menu" class="side-menu" aria-label="側邊導覽">
    <ul>
      <li v-for="item in menuItems" :key="item">
        <button
          type="button"
          class="side-button"
          :aria-current="activeItem === item ? 'page' : undefined"
          @click="selectItem(item)"
        >
          {{ item }}
        </button>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  select: []
}>()

const menuItems = ['遊戲總覽', '最新活動', '系統公告', '遊戲教學', 'VIP專區']
const activeItem = ref('遊戲總覽')

function selectItem(item: string) {
  activeItem.value = item
  emit('select')
}
</script>

<style scoped>
.side-menu {
  width: 200px;
  background-color: #222;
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
  border-bottom: 1px solid #333;
}

.side-button {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-left: 4px solid transparent;
  padding: 15px 20px;
  color: #aaa;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
}

.side-button:hover {
  background-color: #2b2b2b;
  color: #fff;
}

.side-button:focus-visible {
  outline: 2px solid #ffd700;
  outline-offset: -2px;
}

.side-button[aria-current="page"] {
  background-color: #333;
  color: #ffd700;
  border-left-color: #ffd700;
}
</style>
