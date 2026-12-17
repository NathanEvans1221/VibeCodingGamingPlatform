<template>
  <div class="app-container">
    <HeaderNav
      :is-menu-open="isSideMenuOpen"
      @toggle-menu="isSideMenuOpen = !isSideMenuOpen"
    />

    <div class="main-layout">
      <div
        v-if="isSideMenuOpen"
        class="menu-backdrop"
        @click="isSideMenuOpen = false"
      />
      <SideMenu
        :class="['side-menu-container', { 'is-open': isSideMenuOpen }]"
        @select="isSideMenuOpen = false"
      />

      <main class="content-area">
        <CategoryTabs 
          :tabs="categories" 
          v-model="activeCategory" 
        />
        
        <div class="scrollable-content">
          <GameList :games="filteredGames" />
          <FooterInfo />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import SideMenu from './components/SideMenu.vue'
import CategoryTabs from './components/CategoryTabs.vue'
import GameList from './components/GameList.vue'
import FooterInfo from './components/FooterInfo.vue'
import gamesData from './data/games.json'
import type { Category, Game } from './types'

const games: Game[] = gamesData
const activeCategory = ref<string>('all')
const isSideMenuOpen = ref(false)

const categories: Category[] = [
  { id: 'all', label: '全部' },
  { id: 'global', label: '國際區' },
  { id: 'classic', label: 'SLOT' },
  { id: 'chess', label: '棋牌' },
  { id: 'fish', label: '捕魚' },
  { id: 'special', label: '特殊' },
  { id: 'jackpot', label: '彩金' }
]

const filteredGames = computed<Game[]>(() => {
  if (activeCategory.value === 'all') {
    return games
  }
  return games.filter(game => game.category === activeCategory.value)
})
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.main-layout {
  position: relative;
  display: flex;
  flex: 1;
  overflow: hidden; /* Prevent body scroll */
}

.side-menu-container {
  display: none; /* Hidden on mobile by default */
}

.side-menu-container.is-open {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 20;
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.6);
}

.menu-backdrop {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 15;
}

.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #181818;
  overflow: hidden;
}

.scrollable-content {
  flex: 1;
  overflow-y: auto;
}

@media (min-width: 768px) {
  .side-menu-container,
  .side-menu-container.is-open {
    display: block;
    position: static;
    box-shadow: none;
  }

  .menu-backdrop {
    display: none;
  }
}
</style>
