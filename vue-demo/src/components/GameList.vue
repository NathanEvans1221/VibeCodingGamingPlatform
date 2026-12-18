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
        沒有找到相關遊戲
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
  }>(),
  {
    pageSize: 8,
  }
)

defineEmits<{
  select: [game: Game]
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
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
  padding: 20px;
}

.no-data {
  grid-column: 1 / -1;
  text-align: center;
  padding: 40px;
  color: #888;
}

.list-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 4px 20px 28px;
}

.list-summary {
  margin: 0;
  color: #999;
  font-size: 0.88rem;
}

.load-more-button {
  padding: 8px 24px;
  border: 1px solid #ffd700;
  border-radius: 999px;
  background-color: transparent;
  color: #ffd700;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
}

.load-more-button:hover {
  background-color: #ffd700;
  color: #111;
}

.load-more-button:focus-visible {
  outline: 2px solid #ffd700;
  outline-offset: 2px;
}

.scroll-sentinel {
  width: 100%;
  height: 1px;
}
</style>
