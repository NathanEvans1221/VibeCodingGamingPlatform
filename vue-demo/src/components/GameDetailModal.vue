<template>
  <BaseModal
    :open="Boolean(game)"
    :labelled-by="game ? `game-modal-title-${game.id}` : 'game-modal-title'"
    close-label="關閉遊戲詳情"
    max-width="520px"
    @close="emit('close')"
  >
    <div v-if="game" class="modal-body">
      <div class="modal-icon">
        <img :src="iconSrc" :alt="game.name" @error="hasError = true">
      </div>
      <div class="modal-info">
        <span class="category-badge">{{ categoryLabel }}</span>
        <h2 :id="`game-modal-title-${game.id}`">{{ game.name }}</h2>
        <p class="modal-description">{{ game.description }}</p>

        <p v-if="launched" class="launch-notice" role="status">
          已啟動「{{ game.name }}」Demo 試玩模式（此為前端展示環境）。
        </p>

        <div class="modal-actions">
          <button type="button" class="primary-button" @click="launched = true">
            立即試玩 (Demo)
          </button>
          <a
            class="secondary-link"
            :href="game.detailUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            官方介紹頁
          </a>
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseModal from './BaseModal.vue'
import { getCategoryLabel } from '../data/categories'
import type { Game } from '../types'

const props = defineProps<{
  game: Game | null
}>()

const emit = defineEmits<{
  close: []
}>()

const fallbackIcon = `${import.meta.env.BASE_URL}placeholder.svg`
const hasError = ref(false)
const launched = ref(false)

watch(
  () => props.game,
  () => {
    hasError.value = false
    launched.value = false
  }
)

function resolveIconUrl(icon: string): string {
  if (icon.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${icon.slice(1)}`
  }
  return icon
}

const iconSrc = computed(() =>
  !props.game || hasError.value || !props.game.icon ? fallbackIcon : resolveIconUrl(props.game.icon)
)

const categoryLabel = computed(() =>
  props.game ? getCategoryLabel(props.game.category) : ''
)
</script>

<style scoped>
.modal-body {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.modal-icon {
  width: 132px;
  height: 132px;
  flex-shrink: 0;
  border-radius: 10px;
  overflow: hidden;
  background-color: #000;
}

.modal-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-info {
  flex: 1;
  min-width: 0;
}

.category-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: rgba(0, 229, 255, 0.12);
  border: 1px solid var(--color-border-strong);
  color: var(--color-accent);
  font-size: 0.78rem;
  font-weight: 600;
}

.modal-info h2 {
  margin: 8px 0;
  font-size: 1.35rem;
  color: var(--color-text-primary);
}

.modal-description {
  margin: 0 0 14px;
  color: var(--color-text-secondary);
  font-size: 0.94rem;
  line-height: 1.6;
}

.launch-notice {
  margin: 0 0 14px;
  padding: 8px 12px;
  border-radius: 8px;
  background-color: rgba(0, 229, 255, 0.12);
  border: 1px solid var(--color-border-strong);
  color: var(--color-accent-hover);
  font-size: 0.86rem;
}

.modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.primary-button,
.secondary-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 18px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s, box-shadow 0.2s;
}

.primary-button {
  border: none;
  background: var(--gradient-accent);
  color: var(--color-accent-contrast);
  font-weight: 700;
  box-shadow: var(--glow-accent);
}

.primary-button:hover {
  background: var(--gradient-accent-hover);
  box-shadow: var(--glow-accent-strong);
}

.secondary-link {
  border: 1px solid var(--color-border-default);
  color: var(--color-text-secondary);
  background-color: var(--color-bg-control);
}

.secondary-link:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
  box-shadow: var(--glow-accent);
}

.primary-button:focus-visible,
.secondary-link:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

@media (max-width: 540px) {
  .modal-body {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .modal-actions {
    justify-content: center;
  }
}
</style>
