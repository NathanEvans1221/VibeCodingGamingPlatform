# 專案規劃書 (Planning.md)

## 1. 專案概述
本專案為一個 Vue 3 + TypeScript 前端 DEMO，旨在模仿《星城Online》遊戲總覽頁面的核心功能與視覺結構。
目標是建立一個具備響應式設計、組件化結構、基本無障礙支援與互動流程的前端應用。

## 2. 技術棧
- **核心框架**: Vue 3.5 + Vite 6
- **語言**: TypeScript（所有 Vue Single-File Components 均使用 `<script setup lang="ts">` 與型別定義 `src/types.ts`）
- **樣式**: Scoped CSS（深色主題與響應式佈局）
- **路由／導覽**: Hash 路由（`#games`、`#download`、`#topup`、`#support`、`#events`、`#announcements`、`#guide`、`#vip`）與 `hashchange` 狀態同步
- **品質檢查**: `vue-tsc`、`tsc`、Vitest（`happy-dom`）與 ESLint 9

## 3. 檔案結構

```plaintext
vue-demo/
|-- public/
|   |-- placeholder.svg          # 遊戲圖示載入失敗時的本地備援圖
|-- scripts/
|   |-- fetch-icons.js           # 遊戲圖示抓取、本地下載與 Markdown 清單產出腳本
|   |-- fetch-icons.spec.js      # 抓取腳本單元測試
|-- src/
|   |-- components/
|   |   |-- HeaderNav.vue        # 頂部導覽、行動版選單按鈕、會員登入／註冊入口
|   |   |-- SideMenu.vue         # 側邊功能選單（桌面常駐、行動版抽屜切換）
|   |   |-- CategoryTabs.vue     # 遊戲分類標籤
|   |   |-- GameList.vue         # 遊戲清單容器（支援分批與滾動載入）
|   |   |-- GameCard.vue         # 單一遊戲卡片（圖示、分類標籤、簡介、進入遊戲）
|   |   |-- GameDetailModal.vue  # 遊戲詳情與 Demo 試玩彈窗
|   |   |-- AuthModal.vue        # Demo 會員登入／註冊彈窗
|   |   |-- FooterInfo.vue       # 頁腳資訊與條款／隱私／聯絡彈窗
|   |-- data/
|   |   |-- games.json           # 遊戲清單資料（含名稱、分類、圖示、簡介、連結）
|   |   |-- categories.ts        # 分類定義與名稱對照
|   |   |-- sections.ts          # 導覽分頁內容與 Hash 解析
|   |-- __tests__/
|   |   |-- app.spec.ts          # 元件與互動流程測試
|   |-- App.vue                  # 主入口與佈局容器
|   |-- main.ts                  # 程式入口
|   |-- types.ts                 # 共用 TypeScript 型別
```

## 4. 組件詳細功能

### 4.1 App.vue
- 統籌佈局容器、導覽 Hash 狀態、分類與關鍵字搜尋篩選、行動版側邊選單抽屜、詳情彈窗與會員登入狀態。

### 4.2 HeaderNav.vue
- 展示 Logo、行動版側邊選單切換按鈕（`aria-expanded` / `aria-controls`）與頂部主導覽（遊戲介紹、下載專區、儲值中心、客服中心）。
- 提供 Demo 會員登入／註冊按鈕，登入後顯示使用者名稱與登出按鈕。

### 4.3 SideMenu.vue
- 提供快速入口（遊戲總覽、最新活動、系統公告、遊戲教學、VIP專區），同步更新主內容區與 `aria-current="page"`。
- 桌面版（`>= 768px`）常駐側欄；行動版透過頂部按鈕展開抽屜並可點擊遮罩或項目關閉。

### 4.4 CategoryTabs.vue 與搜尋列
- 顯示分類：全部、國際區、SLOT、棋牌、捕魚、特殊、彩金。
- 搭配關鍵字搜尋輸入框（依名稱與簡介篩選），即時更新 `GameList`。

### 4.5 GameList.vue
- 接收篩選後的 `games` 陣列，以 RWD Grid 呈現 `GameCard`。
- 支援分批顯示（預設每批 8 筆）、「載入更多」按鈕與 `IntersectionObserver` 滾動載入，並在無結果時顯示空狀態提示。

### 4.6 GameCard.vue 與 GameDetailModal.vue
- `GameCard.vue` 顯示遊戲圖示（載入失敗自動切換至 `public/placeholder.svg`）、分類標籤、簡介與「進入遊戲」按鈕。
- 點擊後開啟 `GameDetailModal.vue` 檢視完整資訊、啟動 Demo 試玩提示或前往官方介紹頁。

### 4.7 FooterInfo.vue
- 顯示動態版權年份與「服務條款」「隱私權政策」「聯絡我們」互動按鈕，點擊後以無障礙彈窗顯示對應說明。

## 5. 數據來源與驗證
- 透過 `vue-demo/scripts/fetch-icons.js` 從 `https://www.xin-stars.com/GameIntro/GAME_List/` 抓取遊戲圖示並更新 `src/data/games.json`。
- 專案內建 `npm run test`、`npm run lint`、`npm run typecheck:vue` 與 `npm run build` 進行驗證。
