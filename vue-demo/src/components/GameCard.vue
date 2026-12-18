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
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg-card);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--color-border-subtle);
  border-radius: 14px;
  overflow: hidden;
  transition: box-shadow 0.22s, transform 0.22s, border-color 0.22s;
  text-align: center;
}

.game-card:hover {
  border-color: var(--color-border-strong);
  box-shadow: var(--glow-card);
  transform: translateY(-4px);
}

.icon-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background-color: #050814;
}

.icon-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.game-card:hover .icon-wrapper img {
  transform: scale(1.06);
}

.category-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: rgba(6, 12, 28, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--color-border-strong);
  color: var(--color-accent);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.info {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  padding: 14px 12px;
}

.info h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.description {
  margin: 0;
  font-size: 0.8rem;
  color: var(--color-text-muted);
  line-height: 1.45;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.enter-button {
  margin-top: 4px;
  padding: 7px 14px;
  border: 1px solid var(--color-border-strong);
  border-radius: 8px;
  background-color: rgba(0, 229, 255, 0.08);
  color: var(--color-accent);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.enter-button:hover {
  background: var(--gradient-accent);
  border-color: transparent;
  color: var(--color-accent-contrast);
  box-shadow: var(--glow-accent);
}

.enter-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
</style>
