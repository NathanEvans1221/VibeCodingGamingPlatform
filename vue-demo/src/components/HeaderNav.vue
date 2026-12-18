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
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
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
  height: 64px;
  background-color: var(--color-bg-header);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--color-border-default);
  color: var(--color-text-primary);
  box-shadow: 0 4px 24px rgba(2, 6, 23, 0.65), 0 1px 0 rgba(0, 229, 255, 0.16);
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
  width: 38px;
  height: 38px;
  padding: 0;
  border: 1px solid var(--color-border-default);
  border-radius: 8px;
  background-color: var(--color-bg-control);
  color: var(--color-accent);
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s, background-color 0.2s;
}

.menu-toggle:hover {
  border-color: var(--color-accent);
  box-shadow: var(--glow-accent);
}

.menu-toggle:focus-visible,
.nav-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.logo h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.45rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 10px rgba(0, 229, 255, 0.35));
}

.main-menu ul {
  display: flex;
  list-style: none;
  gap: 8px;
  margin: 0;
  padding: 0;
}

.nav-button {
  position: relative;
  background: none;
  border: 1px solid transparent;
  padding: 7px 14px;
  border-radius: 999px;
  white-space: nowrap;
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s, background-color 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.nav-button:hover {
  color: var(--color-text-primary);
  background-color: rgba(0, 229, 255, 0.08);
  border-color: var(--color-border-subtle);
}

.nav-button[aria-current="page"] {
  color: var(--color-accent);
  background-color: rgba(0, 229, 255, 0.12);
  border-color: var(--color-border-strong);
  box-shadow: var(--glow-accent);
}

.auth-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.user-badge {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--color-border-strong);
  background-color: rgba(0, 229, 255, 0.1);
  color: var(--color-accent);
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}

.auth-button {
  padding: 6px 14px;
  border: 1px solid var(--color-border-default);
  border-radius: 8px;
  background-color: var(--color-bg-control);
  color: var(--color-text-primary);
  font-size: 0.88rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s, box-shadow 0.2s, transform 0.15s;
}

.auth-button:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
  box-shadow: var(--glow-accent);
}

.auth-button.primary {
  border-color: transparent;
  background: var(--gradient-accent);
  color: var(--color-accent-contrast);
  font-weight: 700;
  box-shadow: var(--glow-accent);
}

.auth-button.primary:hover {
  background: var(--gradient-accent-hover);
  color: var(--color-accent-contrast);
  box-shadow: var(--glow-accent-strong);
  transform: translateY(-1px);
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
