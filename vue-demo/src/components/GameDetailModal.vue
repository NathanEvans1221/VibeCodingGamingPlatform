<template>
  <div
    v-if="game"
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="`game-modal-title-${game.id}`"
    @click.self="$emit('close')"
  >
    <div class="modal-panel">
      <button
        type="button"
        class="close-button"
        aria-label="關閉遊戲詳情"
        @click="$emit('close')"
      >
        ×
      </button>

      <div class="modal-body">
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
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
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

const iconSrc = computed(() =>
  !props.game || hasError.value || !props.game.icon ? fallbackIcon : props.game.icon
)

const categoryLabel = computed(() =>
  props.game ? getCategoryLabel(props.game.category) : ''
)

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.game) {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgba(0, 0, 0, 0.72);
}

.modal-panel {
  position: relative;
  width: 100%;
  max-width: 520px;
  background-color: #242424;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
}

.close-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: 1px solid #444;
  border-radius: 6px;
  background-color: #2f2f2f;
  color: #ddd;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.close-button:hover {
  color: #fff;
  border-color: #ffd700;
}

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
  padding: 2px 10px;
  border-radius: 999px;
  background-color: #333;
  border: 1px solid rgba(255, 215, 0, 0.6);
  color: #ffd700;
  font-size: 0.78rem;
  font-weight: 600;
}

.modal-info h2 {
  margin: 8px 0;
  font-size: 1.35rem;
  color: #fff;
}

.modal-description {
  margin: 0 0 14px;
  color: #ccc;
  font-size: 0.94rem;
  line-height: 1.6;
}

.launch-notice {
  margin: 0 0 14px;
  padding: 8px 12px;
  border-radius: 6px;
  background-color: rgba(255, 215, 0, 0.14);
  border: 1px solid rgba(255, 215, 0, 0.45);
  color: #ffe678;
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
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.primary-button {
  border: none;
  background-color: #ffd700;
  color: #111;
}

.primary-button:hover {
  background-color: #ffdf33;
}

.secondary-link {
  border: 1px solid #555;
  color: #ddd;
  background-color: transparent;
}

.secondary-link:hover {
  border-color: #ffd700;
  color: #ffd700;
}

.close-button:focus-visible,
.primary-button:focus-visible,
.secondary-link:focus-visible {
  outline: 2px solid #ffd700;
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
