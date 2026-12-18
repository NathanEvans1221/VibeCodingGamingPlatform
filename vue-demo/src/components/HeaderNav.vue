<template>
  <header class="header-nav">
    <div class="header-left">
      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="side-menu"
        aria-label="切換側邊選單"
        @click="$emit('toggleMenu')"
      >
        <span aria-hidden="true">☰</span>
      </button>
      <div class="logo">
        <h1>Online</h1>
      </div>
    </div>
    <nav class="main-menu" aria-label="主要導覽">
      <ul>
        <li v-for="item in menuItems" :key="item.id">
          <button
            type="button"
            class="nav-button"
            :aria-current="activeSection === item.id ? 'page' : undefined"
            @click="$emit('selectSection', item.id)"
          >
            {{ item.label }}
          </button>
        </li>
      </ul>
    </nav>
    <div class="auth-actions">
      <template v-if="currentUser">
        <span class="user-badge">{{ currentUser }}</span>
        <button
          type="button"
          class="auth-button"
          @click="$emit('logout')"
        >
          登出
        </button>
      </template>
      <template v-else>
        <button
          type="button"
          class="auth-button"
          @click="$emit('openAuth', 'login')"
        >
          登入
        </button>
        <button
          type="button"
          class="auth-button primary"
          @click="$emit('openAuth', 'register')"
        >
          註冊
        </button>
      </template>
    </div>
  </header>
</template>

<script setup lang="ts">
import { HEADER_NAV_ITEMS } from '../data/sections'
import type { SectionId } from '../types'

defineProps<{
  isMenuOpen: boolean
  activeSection: SectionId
  currentUser: string | null
}>()

defineEmits<{
  toggleMenu: []
  selectSection: [section: SectionId]
  openAuth: [mode: 'login' | 'register']
  logout: []
}>()

const menuItems = HEADER_NAV_ITEMS
</script>

<style scoped>
.header-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: var(--color-bg-header);
  color: var(--color-text-primary);
  box-shadow: 0 2px 4px rgba(0,0,0,0.5);
  position: relative;
  z-index: 30;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.menu-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: 6px;
  background-color: var(--color-bg-card);
  color: var(--color-text-primary);
  font-size: 1.125rem;
  cursor: pointer;
}

.menu-toggle:focus-visible,
.nav-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.logo h1 {
  margin: 0;
  font-size: 1.5rem;
  color: var(--color-accent);
}

.main-menu ul {
  display: flex;
  list-style: none;
  gap: 20px;
  margin: 0;
  padding: 0;
}

.nav-button {
  background: none;
  border: none;
  padding: 6px 8px;
  border-radius: 4px;
  white-space: nowrap;
  color: var(--color-text-secondary);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.3s;
}

.nav-button:hover {
  color: var(--color-text-primary);
}

.nav-button[aria-current="page"] {
  color: var(--color-accent);
}

.auth-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.user-badge {
  color: var(--color-accent);
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
}

.auth-button {
  padding: 5px 12px;
  border: 1px solid var(--color-border-muted);
  border-radius: 6px;
  background-color: transparent;
  color: #eee;
  font-size: 0.88rem;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;
}

.auth-button:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.auth-button.primary {
  border-color: var(--color-accent);
  background-color: var(--color-accent);
  color: var(--color-accent-contrast);
  font-weight: 600;
}

.auth-button.primary:hover {
  background-color: var(--color-accent-hover);
  color: var(--color-accent-contrast);
}

.auth-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

@media (min-width: 768px) {
  .menu-toggle {
    display: none;
  }
}

@media (max-width: 767px) {
  .header-nav {
    justify-content: flex-start;
    gap: 16px;
    overflow-x: auto;
  }

  .main-menu {
    overflow-x: auto;
  }

  .main-menu ul {
    gap: 12px;
  }
}
</style>
