<template>
  <article class="game-card">
    <div class="icon-wrapper">
      <img
        :src="iconSrc"
        :alt="game.name"
        loading="lazy"
        decoding="async"
        @error="useFallbackIcon"
      >
      <span class="category-badge">{{ categoryLabel }}</span>
    </div>
    <div class="info">
      <h3>{{ game.name }}</h3>
      <p class="description">{{ game.description }}</p>
      <button
        type="button"
        class="enter-button"
        :aria-label="`檢視並進入 ${game.name}`"
        @click="$emit('select', game)"
      >
        進入遊戲
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { getCategoryLabel } from '../data/categories'
import type { Game } from '../types'

const props = defineProps<{
  game: Game
}>()

defineEmits<{
  select: [game: Game]
}>()

const fallbackIcon = `${import.meta.env.BASE_URL}placeholder.svg`
const hasError = ref(false)

watch(
  () => props.game.icon,
  () => {
    hasError.value = false
  }
)

function resolveIconUrl(icon: string): string {
  if (icon.startsWith('/')) {
    return `${import.meta.env.BASE_URL}${icon.slice(1)}`
  }
  return icon
}

const iconSrc = computed(() =>
  hasError.value || !props.game.icon ? fallbackIcon : resolveIconUrl(props.game.icon)
)

const categoryLabel = computed(() => getCategoryLabel(props.game.category))

function useFallbackIcon() {
  hasError.value = true
}
</script>

<style scoped>
.game-card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-card);
  border-radius: 8px;
  overflow: hidden;
  transition: box-shadow 0.2s, transform 0.2s;
  text-align: center;
}

.game-card:hover {
  box-shadow: 0 5px 15px rgba(0,0,0,0.5);
  transform: translateY(-2px);
}

.icon-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background-color: #000;
}

.icon-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: rgba(17, 17, 17, 0.82);
  border: 1px solid rgba(255, 215, 0, 0.55);
  color: var(--color-accent);
  font-size: 0.72rem;
  font-weight: 600;
}

.info {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  padding: 12px 10px;
}

.info h3 {
  margin: 0;
  font-size: 1rem;
  color: #eee;
}

.description {
  margin: 0;
  font-size: 0.8rem;
  color: var(--color-text-muted);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.enter-button {
  margin-top: 4px;
  padding: 6px 12px;
  border: 1px solid var(--color-accent);
  border-radius: 6px;
  background-color: transparent;
  color: var(--color-accent);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.enter-button:hover {
  background-color: var(--color-accent);
  color: var(--color-accent-contrast);
}

.enter-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
</style>
