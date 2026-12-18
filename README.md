# VibeCodingGamingPlatform
Vibe Coding 使用 Google Antigravity 配合 Comet 瀏覽器分析需求，來模仿某知名遊戲平台，並記錄所下的 PROMPT、CHANGELOG(修改紀錄)、PLANNING(專案規劃)、ICON(爬蟲抓取遊戲圖示的說明)等文件，全程包含之後的修BUG、改版等只動一張嘴不寫半行 Code 的完整紀錄。

![Online](./images/Online.png)

## PROMPT
[PROMPT](./PROMPT.md)

## 環境設定
Node.js v22  
參考 [.nvmrc](.nvmrc) 檔案設定  
vue 3.5.25  
Google Antigravity 使用 Gemini 3 Pro (High) 模式  

## Vue DEMO 專案的建立與分析
1. 分析結果: 已建立 Planning.md，包含詳細的組件結構與功能規劃。
2. 專案內容: 已在 vue-demo 資料夾中建立 Vue 3 + Vite 專案，並實作了所有要求的組件 (HeaderNav, SideMenu, CategoryTabs, GameList, GameCard, FooterInfo)。
3. 數據: 遊戲名稱已從目標網站提取並存入 src/data/games.json。
4. 遊戲資料: `vue-demo/src/data/games.json` 已保存遊戲名稱、分類與本地圖示路徑（`vue-demo/public/icons/`）；圖示載入失敗時會顯示本地備援圖。
5. 執行: 請進入 vue-demo 資料夾執行 npm install 與 npm run dev 即可預覽。

## 執行方式

進入 `vue-demo` 目錄後執行：

```bash
cd vue-demo

# 1. 安裝依賴（首次或依賴有更新時）
npm install

# 2. 啟動開發伺服器（瀏覽器預覽）
npm run dev
```

### 其他常用指令

```bash
# 建置正式版與本地預覽
npm run build
npm run preview

# 執行測試、Lint 與 Vue 型別檢查
npm run test
npm run lint
npm run typecheck:vue
```

## 圖示自動抓取腳本

`node scripts/fetch-icons.js` 會從 https://www.xin-stars.com/GameIntro/GAME_List/ 抓取每個遊戲的真實圖示 URL，並更新 `src/data/games.json`。

### 使用方式

```bash
cd vue-demo

# 抓取遠端圖示 URL 並更新 games.json
npm run fetch-icons

# 下載圖示到本地（預設 public/icons），搭配 --use-local 可將 games.json 改為本地路徑
node scripts/fetch-icons.js --download
node scripts/fetch-icons.js --download public/icons --use-local

# 產出遊戲 ICON 的 Markdown 對應表（預設 src/data/icon-list.md）
node scripts/fetch-icons.js --markdown

# 離線模式：依現有 games.json 直接產出 Markdown 表格或下載圖示
node scripts/fetch-icons.js --offline --markdown src/data/icon-list.md
```

執行完畢後重新啟動開發伺服器 `npm run dev`，即可看到更新後的圖示。若遠端圖示載入失敗，`GameCard.vue` 會顯示 `public/placeholder.svg`。
## 相關文件說明

- **Planning.md**  
  記錄了專案的需求分析、技術棧、檔案結構與各 Vue 組件的設計規劃，作為開發前的藍圖與後續維護的參考。

- **CHANGE.md**  
  詳細的變更日誌，列出每次提交的問題描述、解決方案與時間戳記，方便追蹤專案演進與協作決策。

- **ICON.md**  
  說明了遊戲圖示（icon）問題的根因、解決流程以及自動抓取腳本的實作細節，提供未來更新圖示的操作指引。
