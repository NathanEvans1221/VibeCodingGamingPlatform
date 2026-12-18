<template>
  <section class="game-list-section" aria-label="遊戲清單">
    <div class="game-list">
      <GameCard
        v-for="game in visibleGames"
        :key="game.id"
        :game="game"
        @select="$emit('select', $event)"
      />
      <div v-if="games.length === 0" class="no-data">
        <p class="no-data-message">沒有找到相關遊戲</p>
        <button
          v-if="canReset"
          type="button"
          class="reset-filter-button"
          @click="$emit('reset')"
        >
          重設篩選
        </button>
      </div>
    </div>

    <div v-if="games.length > 0" class="list-footer">
      <p class="list-summary">
        已顯示 {{ visibleGames.length }} / {{ games.length }} 款遊戲
      </p>
      <button
        v-if="hasMore"
        type="button"
        class="load-more-button"
        @click="loadMore"
      >
        載入更多
      </button>
      <div v-if="hasMore" ref="sentinelRef" class="scroll-sentinel" aria-hidden="true" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import GameCard from './GameCard.vue'
import type { Game } from '../types'

const props = withDefaults(
  defineProps<{
    games: Game[]
    pageSize?: number
    canReset?: boolean
  }>(),
  {
    pageSize: 8,
    canReset: false,
  }
)

defineEmits<{
  select: [game: Game]
  reset: []
}>()

const visibleCount = ref(props.pageSize)
const sentinelRef = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

watch(
  () => [props.games, props.pageSize] as const,
  () => {
    visibleCount.value = props.pageSize
  }
)

const visibleGames = computed(() => props.games.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < props.games.length)

function loadMore() {
  visibleCount.value = Math.min(props.games.length, visibleCount.value + props.pageSize)
}

function setupObserver() {
  observer?.disconnect()
  observer = null

  if (typeof IntersectionObserver === 'undefined' || !sentinelRef.value) {
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting) && hasMore.value) {
        loadMore()
      }
    },
    { rootMargin: '120px' }
  )

  observer.observe(sentinelRef.value)
}

watch(sentinelRef, () => {
  setupObserver()
})

onMounted(() => {
  setupObserver()
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<style scoped>
.game-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
  gap: 20px;
  padding: 24px 20px;
}

.no-data {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
  padding: 48px 20px;
  color: var(--color-text-muted);
}

.no-data-message {
  margin: 0;
}

.reset-filter-button {
  padding: 8px 20px;
  border: 1px solid var(--color-border-strong);
  border-radius: 999px;
  background-color: rgba(0, 229, 255, 0.08);
  color: var(--color-accent);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
}

.reset-filter-button:hover {
  background: var(--gradient-accent);
  border-color: transparent;
  color: var(--color-accent-contrast);
  box-shadow: var(--glow-accent);
}

.reset-filter-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.list-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 4px 20px 32px;
}

.list-summary {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.86rem;
  letter-spacing: 0.03em;
}

.load-more-button {
  padding: 9px 26px;
  border: 1px solid var(--color-border-strong);
  border-radius: 999px;
  background-color: rgba(0, 229, 255, 0.08);
  color: var(--color-accent);
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s, transform 0.15s;
}

.load-more-button:hover {
  background: var(--gradient-accent);
  border-color: transparent;
  color: var(--color-accent-contrast);
  box-shadow: var(--glow-accent);
  transform: translateY(-1px);
}

.load-more-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.scroll-sentinel {
  width: 100%;
  height: 1px;
}
</style>
