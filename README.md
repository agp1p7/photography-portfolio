# 個人攝影作品集網站 Photography Portfolio

採用 **Next.js (App Router) + Tailwind CSS + Sharp** 建置，專為「活動紀錄、人像寫真、街頭紀實」攝影師設計的極簡雜誌畫廊作品集，專注讓影像自己說話並兼顧接案洽詢轉換。

## 快速客製化你的資訊

1. **修改個人品牌與聯絡方式**
   編輯 [`src/config/site.ts`](src/config/site.ts)：
   - `brandName`、`brandChineseName`、`photographerName`
   - `heroHeadline`、`heroSubline`
   - `email`、`instagramUrl`、`lineUrl`、`threadsUrl`
   - `about` 自我介紹段落與常駐城市

2. **替換或新增攝影專案（`content/projects/`）**
   在 `content/projects/` 底下建立一個資料夾（建議以數字前綴控制預設排序，例如 `07-summer-portrait/`），放入：
   - 高畫質原圖（`.jpg` / `.png` / `.webp`，依檔名順序呈現）
   - 一份 `project.json`：
     ```json
     {
       "title": "專案中文標題",
       "subtitle": "English Editorial Subtitle",
       "category": "events",
       "year": "2026",
       "featuredOnHome": true,
       "order": 1,
       "homeLayout": "wide",
       "cover": "01.jpg",
       "archiveImages": ["01.jpg"]
     }
     ```
   - `category` 可選：`"events"`（活動紀錄）、`"portraits"`（人像寫真）、`"street"`（街頭紀實）
   - `homeLayout` 可選：`"wide"`、`"editorial-left"`、`"editorial-right"`、`"compact"`

3. **新增獨立單張牆作品（`content/archive/`）**
   不屬於任何專案系列的單幅攝影（例如日常街拍），可直接把圖片放進：
   - `content/archive/events/`
   - `content/archive/portraits/`
   - `content/archive/street/`

4. **替換「關於我」個人肖像**
   將一張個人肖像放入 `content/about/`（會自動覆蓋範例照片）。

## 圖片最佳化與開發指令

每次新增或更新 `content/` 內的照片後，執行開發或建置指令時都會自動觸發 `scripts/optimize-images.mjs`：
- 自動依 EXIF 校正方向並**清除隱私 EXIF 元資料**
- 將最長邊自動縮放至 **2200px 以內**（避免原圖外流）並輸出高畫質 **WebP**
- 產生 Blur 漸進載入縮圖與精準尺寸，確保畫面零跳動

```bash
npm install
npm run optimize   # 手動執行圖片最佳化並更新 manifest
npm run dev        # 啟動本地預覽 http://localhost:3000
npm run build      # 建置正式版本
```

## 接案表單寄信設定（Resend）

複製 `.env.example` 為 `.env.local` 並填入：
- `RESEND_API_KEY`：至 [Resend](https://resend.com) 申請免費 API Key（每月 3,000 封免費額度）
- `CONTACT_TO_EMAIL`：接收客戶詢價的信箱
- `CONTACT_FROM_EMAIL`：寄件地址（未設定自訂網域前可用 `onboarding@resend.dev` 測試）

> 若未填寫 `RESEND_API_KEY`，聯絡表單仍可在「測試模式」運作並提供一鍵 `mailto:` 備援連結。

## 部署到 Vercel

1. 將此專案推上 GitHub Repository（或使用 Vercel CLI `vercel`）。
2. 至 Vercel 匯入專案，在 **Environment Variables** 填入 `.env.example` 裡的變數。
3. Vercel 每次執行 `npm run build` 時會自動跑 `prebuild` 處理圖片並發布到全球 CDN。
