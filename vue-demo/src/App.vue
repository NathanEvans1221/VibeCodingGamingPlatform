<template>
  <div class="app-container">
    <HeaderNav
      :is-menu-open="isSideMenuOpen"
      :active-section="activeSection"
      :current-user="currentUser"
      @toggle-menu="isSideMenuOpen = !isSideMenuOpen"
      @select-section="navigateTo"
      @open-auth="openAuthModal"
      @logout="currentUser = null"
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
        <div v-if="activeSection === 'games'" class="catalog-controls">
          <CategoryTabs
            :tabs="categories"
            :counts="categoryCounts"
            v-model="activeCategory"
          />
          <div class="search-bar">
            <input
              v-model.trim="searchQuery"
              type="search"
              class="search-input"
              placeholder="搜尋遊戲名稱或介紹…"
              aria-label="搜尋遊戲"
            >
            <button
              v-if="searchQuery"
              type="button"
              class="clear-search-button"
              aria-label="清除搜尋關鍵字"
              @click="searchQuery = ''"
            >
              清除
            </button>
          </div>
        </div>

        <div class="scrollable-content">
          <GameList
            v-if="activeSection === 'games'"
            :games="filteredGames"
            :can-reset="hasActiveFilter"
            @select="selectedGame = $event"
            @reset="resetFilters"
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
    <AuthModal
      :open="isAuthModalOpen"
      :initial-mode="authMode"
      @close="isAuthModalOpen = false"
      @authenticated="handleAuthenticated"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import SideMenu from './components/SideMenu.vue'
import CategoryTabs from './components/CategoryTabs.vue'
import GameList from './components/GameList.vue'
import GameDetailModal from './components/GameDetailModal.vue'
import AuthModal, { type AuthMode } from './components/AuthModal.vue'
import FooterInfo from './components/FooterInfo.vue'
import gamesData from './data/games.json'
import { CATEGORIES } from './data/categories'
import { SECTION_CONTENTS, parseSectionFromHash } from './data/sections'
import type { Category, Game, SectionId } from './types'

const games: Game[] = gamesData
const activeCategory = ref<string>('all')
const searchQuery = ref<string>('')
const isSideMenuOpen = ref(false)
const activeSection = ref<SectionId>(parseSectionFromHash(window.location.hash))
const selectedGame = ref<Game | null>(null)
const currentUser = ref<string | null>(null)
const isAuthModalOpen = ref(false)
const authMode = ref<AuthMode>('login')

function openAuthModal(mode: AuthMode) {
  authMode.value = mode
  isAuthModalOpen.value = true
}

function handleAuthenticated(username: string) {
  currentUser.value = username
  isAuthModalOpen.value = false
}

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

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isSideMenuOpen.value) {
    isSideMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('hashchange', handleHashChange)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('hashchange', handleHashChange)
  window.removeEventListener('keydown', handleKeydown)
})

const categories: Category[] = CATEGORIES

const categoryCounts = computed<Record<string, number>>(() => {
  const counts: Record<string, number> = { all: games.length }
  for (const game of games) {
    counts[game.category] = (counts[game.category] ?? 0) + 1
  }
  return counts
})

const hasActiveFilter = computed(
  () => activeCategory.value !== 'all' || searchQuery.value.length > 0
)

function resetFilters() {
  activeCategory.value = 'all'
  searchQuery.value = ''
}

const filteredGames = computed<Game[]>(() => {
  const keyword = searchQuery.value.toLowerCase()
  return games.filter((game) => {
    const matchesCategory = activeCategory.value === 'all' || game.category === activeCategory.value
    if (!matchesCategory) {
      return false
    }
    if (!keyword) {
      return true
    }
    return (
      game.name.toLowerCase().includes(keyword) ||
      game.description.toLowerCase().includes(keyword)
    )
  })
})
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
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
  background-color: var(--color-bg-content);
  overflow: hidden;
}

.catalog-controls {
  background-color: var(--color-bg-bar);
  border-bottom: 1px solid var(--color-border-subtle);
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 20px 16px;
}

.search-input {
  flex: 1;
  max-width: 360px;
  padding: 8px 14px;
  border: 1px solid var(--color-border-strong);
  border-radius: 999px;
  background-color: var(--color-bg-card);
  color: var(--color-text-primary);
  font-size: 0.92rem;
}

.search-input::placeholder {
  color: var(--color-text-subtle);
}

.search-input:focus-visible,
.clear-search-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.clear-search-button {
  padding: 6px 12px;
  border: 1px solid var(--color-border-muted);
  border-radius: 6px;
  background-color: var(--color-bg-control);
  color: var(--color-text-secondary);
  font-size: 0.85rem;
  cursor: pointer;
}

.clear-search-button:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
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
  color: var(--color-accent);
  font-size: 1.5rem;
}

.section-subtitle {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.back-button {
  padding: 8px 16px;
  border: 1px solid var(--color-accent);
  border-radius: 6px;
  background-color: transparent;
  color: var(--color-accent);
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.2s, color 0.2s;
}

.back-button:hover {
  background-color: var(--color-accent);
  color: var(--color-accent-contrast);
}

.back-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.section-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.section-card {
  background-color: #252525;
  border: 1px solid var(--color-bg-elevated);
  border-radius: 8px;
  padding: 18px;
}

.section-card h3 {
  margin: 0 0 8px;
  font-size: 1.05rem;
  color: var(--color-text-primary);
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
