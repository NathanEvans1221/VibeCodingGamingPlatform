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

    <BaseModal
      :open="Boolean(activeTopic)"
      :labelled-by="activeTopic ? `footer-topic-${activeTopic.id}` : 'footer-topic'"
      close-label="關閉資訊視窗"
      max-width="440px"
      panel-class="footer-modal-panel"
      @close="activeTopic = null"
    >
      <div v-if="activeTopic" class="footer-modal-content">
        <h2 :id="`footer-topic-${activeTopic.id}`" class="footer-modal-title">
          {{ activeTopic.label }}
        </h2>
        <p class="footer-modal-body">{{ activeTopic.content }}</p>
      </div>
    </BaseModal>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseModal from './BaseModal.vue'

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
</script>

<style scoped>
.footer-info {
  background-color: rgba(6, 10, 22, 0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--color-text-subtle);
  padding: 24px 20px;
  text-align: center;
  font-size: 0.88rem;
  border-top: 1px solid var(--color-border-subtle);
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
  color: var(--color-accent);
}

.footer-link-button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.footer-modal-content {
  text-align: left;
  padding-right: 28px;
}

.footer-modal-title {
  margin: 0 0 12px;
  font-size: 1.2rem;
  color: var(--color-accent);
}

.footer-modal-body {
  margin: 0;
  color: #ccc;
  line-height: 1.6;
}
</style>
