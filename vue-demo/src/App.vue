<template>
  <div class="app-container">
    <HeaderNav
      :is-menu-open="isSideMenuOpen"
      :active-section="activeSection"
      @toggle-menu="isSideMenuOpen = !isSideMenuOpen"
      @select-section="navigateTo"
    />

    <div class="main-layout">
      <div
        v-if="isSideMenuOpen"
        class="menu-backdrop"
        @click="isSideMenuOpen = false"
      />
      <SideMenu
        :class="['side-menu-container', { 'is-open': isSideMenuOpen }]"
        :active-section="activeSection"
        @select="navigateTo"
      />

      <main class="content-area">
        <CategoryTabs
          v-if="activeSection === 'games'"
          :tabs="categories"
          v-model="activeCategory"
        />

        <div class="scrollable-content">
          <GameList
            v-if="activeSection === 'games'"
            :games="filteredGames"
            @select="selectedGame = $event"
          />
          <section v-else-if="currentSectionContent" class="section-view" :aria-label="currentSectionContent.title">
            <div class="section-header">
              <div>
                <h2>{{ currentSectionContent.title }}</h2>
                <p class="section-subtitle">{{ currentSectionContent.subtitle }}</p>
              </div>
              <button type="button" class="back-button" @click="navigateTo('games')">
                返回遊戲總覽
              </button>
            </div>
            <div class="section-grid">
              <article v-for="item in currentSectionContent.items" :key="item.title" class="section-card">
                <h3>{{ item.title }}</h3>
                <p>{{ item.detail }}</p>
              </article>
            </div>
          </section>
          <FooterInfo />
        </div>
      </main>
    </div>

    <GameDetailModal :game="selectedGame" @close="selectedGame = null" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import SideMenu from './components/SideMenu.vue'
import CategoryTabs from './components/CategoryTabs.vue'
import GameList from './components/GameList.vue'
import GameDetailModal from './components/GameDetailModal.vue'
import FooterInfo from './components/FooterInfo.vue'
import gamesData from './data/games.json'
import { CATEGORIES } from './data/categories'
import { SECTION_CONTENTS, parseSectionFromHash } from './data/sections'
import type { Category, Game, SectionId } from './types'

const games: Game[] = gamesData
const activeCategory = ref<string>('all')
const isSideMenuOpen = ref(false)
const activeSection = ref<SectionId>(parseSectionFromHash(window.location.hash))
const selectedGame = ref<Game | null>(null)

const currentSectionContent = computed(() =>
  activeSection.value === 'games' ? null : SECTION_CONTENTS[activeSection.value]
)

function navigateTo(section: SectionId) {
  activeSection.value = section
  isSideMenuOpen.value = false
  const targetHash = `#${section}`
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash
  }
}

function handleHashChange() {
  activeSection.value = parseSectionFromHash(window.location.hash)
}

onMounted(() => {
  window.addEventListener('hashchange', handleHashChange)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', handleHashChange)
})

const categories: Category[] = CATEGORIES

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

.section-view {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 20px 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.section-header h2 {
  margin: 0 0 6px;
  color: #ffd700;
  font-size: 1.5rem;
}

.section-subtitle {
  margin: 0;
  color: #aaa;
  font-size: 0.95rem;
}

.back-button {
  padding: 8px 16px;
  border: 1px solid #ffd700;
  border-radius: 6px;
  background-color: transparent;
  color: #ffd700;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.2s, color 0.2s;
}

.back-button:hover {
  background-color: #ffd700;
  color: #111;
}

.back-button:focus-visible {
  outline: 2px solid #ffd700;
  outline-offset: 2px;
}

.section-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.section-card {
  background-color: #252525;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 18px;
}

.section-card h3 {
  margin: 0 0 8px;
  font-size: 1.05rem;
  color: #fff;
}

.section-card p {
  margin: 0;
  color: #bbb;
  font-size: 0.92rem;
  line-height: 1.6;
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
