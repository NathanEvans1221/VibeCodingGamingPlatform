<template>
  <footer class="footer-info">
    <div class="footer-content">
      <p>&copy; {{ currentYear }} Online. All Rights Reserved.</p>
      <nav class="links" aria-label="頁腳資訊">
        <button
          v-for="item in footerItems"
          :key="item.id"
          type="button"
          class="footer-link-button"
          @click="activeTopic = item"
        >
          {{ item.label }}
        </button>
      </nav>
    </div>

    <div
      v-if="activeTopic"
      class="footer-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`footer-topic-${activeTopic.id}`"
      @click.self="activeTopic = null"
    >
      <div class="footer-modal-panel">
        <div class="footer-modal-header">
          <h2 :id="`footer-topic-${activeTopic.id}`">{{ activeTopic.label }}</h2>
          <button
            type="button"
            class="footer-close-button"
            aria-label="關閉資訊視窗"
            @click="activeTopic = null"
          >
            ×
          </button>
        </div>
        <p class="footer-modal-body">{{ activeTopic.content }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface FooterTopic {
  id: 'terms' | 'privacy' | 'contact'
  label: string
  content: string
}

const currentYear = new Date().getFullYear()
const activeTopic = ref<FooterTopic | null>(null)

const footerItems: FooterTopic[] = [
  {
    id: 'terms',
    label: '服務條款',
    content: '本專案為前端介面示範用途（Demo），頁面資料與互動流程僅供學習與展示，不涉及實際交易或商業營運。',
  },
  {
    id: 'privacy',
    label: '隱私權政策',
    content: '本 Demo 不會蒐集、追蹤或上傳任何個人資料；登入與搜尋狀態僅保留於當前瀏覽器記憶體中。',
  },
  {
    id: 'contact',
    label: '聯絡我們',
    content: '若對本 Demo 介面或原始碼有建議，請透過 GitHub Repository Issues 回報與討論。',
  },
]

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && activeTopic.value) {
    activeTopic.value = null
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
.footer-info {
  background-color: #111;
  color: #666;
  padding: 20px;
  text-align: center;
  font-size: 0.9rem;
  border-top: 1px solid #222;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}

.links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 16px;
}

.footer-link-button {
  background: none;
  border: none;
  padding: 4px 6px;
  color: #999;
  font-size: 0.9rem;
  cursor: pointer;
  transition: color 0.2s;
}

.footer-link-button:hover {
  color: #ffd700;
}

.footer-link-button:focus-visible,
.footer-close-button:focus-visible {
  outline: 2px solid #ffd700;
  outline-offset: 2px;
}

.footer-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: rgba(0, 0, 0, 0.72);
  text-align: left;
}

.footer-modal-panel {
  width: 100%;
  max-width: 440px;
  background-color: #242424;
  border: 1px solid #3a3a3a;
  border-radius: 12px;
  padding: 20px 24px;
  color: #ddd;
}

.footer-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.footer-modal-header h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #ffd700;
}

.footer-close-button {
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

.footer-modal-body {
  margin: 0;
  color: #ccc;
  line-height: 1.6;
}
</style>
