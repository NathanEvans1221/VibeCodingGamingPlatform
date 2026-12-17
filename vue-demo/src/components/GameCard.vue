<template>
  <div class="game-card">
    <div class="icon-wrapper">
      <img
        :src="iconSrc"
        :alt="game.name"
        loading="lazy"
        decoding="async"
        @error="useFallbackIcon"
      >
    </div>
    <div class="info">
      <h3>{{ game.name }}</h3>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Game } from '../types'

const props = defineProps<{
  game: Game
}>()

const fallbackIcon = '/placeholder.svg'
const hasError = ref(false)

watch(
  () => props.game.icon,
  () => {
    hasError.value = false
  }
)

const iconSrc = computed(() =>
  hasError.value || !props.game.icon ? fallbackIcon : props.game.icon
)

function useFallbackIcon() {
  hasError.value = true
}
</script>

<style scoped>
.game-card {
  background-color: #2a2a2a;
  border-radius: 8px;
  overflow: hidden;
  transition: box-shadow 0.2s;
  text-align: center;
  padding-bottom: 10px;
}

.game-card:hover {
  box-shadow: 0 5px 15px rgba(0,0,0,0.5);
}

.icon-wrapper {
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

.info h3 {
  margin: 10px 0 0;
  font-size: 1rem;
  color: #eee;
  padding: 0 10px;
}
</style>
