import type { NavItem, SectionContent, SectionId } from '../types'

export const HEADER_NAV_ITEMS: NavItem[] = [
  { id: 'games', label: '遊戲介紹' },
  { id: 'download', label: '下載專區' },
  { id: 'topup', label: '儲值中心' },
  { id: 'support', label: '客服中心' },
]

export const SIDE_MENU_ITEMS: NavItem[] = [
  { id: 'games', label: '遊戲總覽' },
  { id: 'events', label: '最新活動' },
  { id: 'announcements', label: '系統公告' },
  { id: 'guide', label: '遊戲教學' },
  { id: 'vip', label: 'VIP專區' },
]

export const VALID_SECTION_IDS = new Set<SectionId>([
  'games',
  'download',
  'topup',
  'support',
  'events',
  'announcements',
  'guide',
  'vip',
])

export const SECTION_CONTENTS: Record<Exclude<SectionId, 'games'>, SectionContent> = {
  download: {
    id: 'download',
    title: '下載專區',
    subtitle: '跨平台用戶端安裝資訊（Demo 展示）',
    items: [
      { title: 'Windows 桌面版', detail: '支援 Windows 10 / 11，提供完整大廳與高畫質模式。' },
      { title: 'iOS / Android 行動版', detail: '透過行動裝置隨時進入遊戲，同步帳號與收藏紀錄。' },
      { title: '免安裝網頁版', detail: '使用現代瀏覽器即可直接體驗遊戲目錄與試玩介面。' },
    ],
  },
  topup: {
    id: 'topup',
    title: '儲值中心',
    subtitle: '常見儲值管道與優惠說明（Demo 展示）',
    items: [
      { title: '超商代碼／點數卡', detail: '支援 24 小時即時入點，無須綁定信用卡。' },
      { title: '線上行動支付', detail: '提供快速結帳流程與歷史交易查詢介面。' },
      { title: '首儲加碼禮包', detail: '首次儲值可解鎖新手紅利與限定徽章。' },
    ],
  },
  support: {
    id: 'support',
    title: '客服中心',
    subtitle: '常見問題與問題回報窗口（Demo 展示）',
    items: [
      { title: '帳號與安全協助', detail: '協助處理密碼重設、裝置綁定與登入異常。' },
      { title: '遊戲異常回報', detail: '提供截圖與遊戲名稱即可快速追蹤處理進度。' },
      { title: '服務時間', detail: '每日 09:00 – 24:00 線上客服即時回覆。' },
    ],
  },
  events: {
    id: 'events',
    title: '最新活動',
    subtitle: '限時賽事與每日簽到活動（Demo 展示）',
    items: [
      { title: '週末彩金加倍賽', detail: '指定 SLOT 與彩金機台累積獎池限時加碼。' },
      { title: '連續登入好禮', detail: '累積登入達指定天數即可領取免費體驗券。' },
      { title: '新機台試玩挑戰', detail: '體驗最新上架遊戲並完成任務即可獲得成就稱號。' },
    ],
  },
  announcements: {
    id: 'announcements',
    title: '系統公告',
    subtitle: '維護排程與版本更新通知（Demo 展示）',
    items: [
      { title: '每週例行維護通知', detail: '固定於週三 08:00 – 10:00 進行伺服器優化與資料備份。' },
      { title: '遊戲圖示載入優化', detail: '新增圖片延遲載入與本機備援圖示，提升瀏覽穩定度。' },
      { title: '行動版介面升級', detail: '新增側邊抽屜選單與鍵盤焦點無障礙支援。' },
    ],
  },
  guide: {
    id: 'guide',
    title: '遊戲教學',
    subtitle: '快速上手各類機台與玩法規則（Demo 展示）',
    items: [
      { title: 'SLOT 機台入門', detail: '了解賠付線、免費遊戲觸發條件與倍率計算方式。' },
      { title: '棋牌與捕魚基礎', detail: '掌握房間倍率選擇、道具切換與基本操作介面。' },
      { title: '分類篩選技巧', detail: '使用上方分類標籤快速切換國際區、SLOT、棋牌與捕魚遊戲。' },
    ],
  },
  vip: {
    id: 'vip',
    title: 'VIP專區',
    subtitle: '會員等級權益與專屬禮遇（Demo 展示）',
    items: [
      { title: '等級晉升回饋', detail: '依活躍度累積升級，解鎖專屬徽章與每週回饋。' },
      { title: '專屬客服通道', detail: '高等級會員享有優先處理與專屬活動通知。' },
      { title: '限定機台搶先看', detail: '搶先預覽即將推出的特別企劃與主題機台。' },
    ],
  },
}

export function parseSectionFromHash(hash: string): SectionId {
  const cleaned = hash.replace(/^#\/?/, '').trim() as SectionId
  return VALID_SECTION_IDS.has(cleaned) ? cleaned : 'games'
}
