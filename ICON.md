# ICON 修正與抓取流程說明

本文件記錄 **Vue DEMO** 專案中遊戲 ICON 的抓取方式、本地化與備援機制，供維護與後續擴充參考。

## 1. 背景說明
- 早期 `src/data/games.json` 的 `icon` 欄位使用佔位圖 URL；現已透過 `vue-demo/scripts/fetch-icons.js` 更新為真實遊戲圖示 URL。
- 為避免網路異常或遠端圖床失效造成破圖，`GameCard.vue` 與 `GameDetailModal.vue` 均內建載入失敗備援機制，自動切換至 `vue-demo/public/placeholder.svg`。

## 2. 抓取腳本實作 (`vue-demo/scripts/fetch-icons.js`)

### 2.1 技術方案
- 使用 Node.js 內建原生 `fetch` 與 `AbortSignal.timeout(15000)` 取得列表頁 HTML。
- 使用輕量級 `node-html-parser` 解析 `a.js-item.game-card` 內的 `img` 與 `span`，取代舊版 `node-fetch` 與 `jsdom`，以消除依賴安全弱點。

### 2.2 支援的 CLI 參數

```bash
# 於 vue-demo/ 目錄執行：抓取遠端圖示 URL 並更新 src/data/games.json
npm run fetch-icons

# 同時將圖示下載至本地 public/icons/
node scripts/fetch-icons.js --download

# 下載至指定目錄，並將 games.json 的 icon 欄位改寫為本地路徑 (/icons/...)
node scripts/fetch-icons.js --download public/icons --use-local

# 輸出 Markdown 對應表（預設寫入 src/data/icon-list.md）
node scripts/fetch-icons.js --markdown

# 離線模式：不重抓列表頁，直接依現有 games.json 產出 Markdown 表格或下載圖示
node scripts/fetch-icons.js --offline --markdown src/data/icon-list.md

# 查看完整說明
node scripts/fetch-icons.js --help
```

## 3. 錯誤處理與防呆
- 列表頁回應非 2xx、解析不到任何圖示或與本地 `games.json` 零筆相符時，腳本會中止並保持既有 `games.json` 不變。
- 單一遊戲未匹配時保留原本的 `icon` 值並輸出警告。
- `GameCard.vue` 監聽 `props.game.icon` 變化，更換圖示來源時會自動重設錯誤狀態；載入失敗時顯示 `/placeholder.svg`。

## 4. 驗證方式
於 `vue-demo/` 目錄執行：

```bash
node --check scripts/fetch-icons.js
npm run test
```

- `scripts/fetch-icons.spec.js` 會驗證 CLI 參數解析、副檔名擷取與 Markdown 表格格式輸出。
- 若目標網站 DOM 結構調整，請更新 `scripts/fetch-icons.js` 中的選擇器（目前為 `a.js-item.game-card`）。
