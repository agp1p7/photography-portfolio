export const siteConfig = {
  /** 品牌或攝影師名稱（顯示於頁首、頁尾與 SEO 標題） */
  brandName: "HAMILTON",
  brandChineseName: "",
  photographerName: "Hamilton",

  /** 網站定位副標與首頁雜誌宣言 */
  roleLabel: "Event · Portrait · Street Photography",
  heroKicker: "Taipei & Taichung Based Photographer",
  heroHeadline: "在流動的光影與現場之間，留下誠實而安靜的凝視。",
  heroSubline:
    "常駐台北與台中，專注於活動紀實、自然光人像寫真與城市街頭觀察，承接品牌活動與個人委託拍攝。",

  /** 所在地與接案狀態 */
  location: "常駐台北・台中 Taipei / Taichung — 全台及海外皆可預約",
  availabilityNote: "2026 Q4 – 2027 Q1 活動紀錄與人像檔期開放預約中",

  /** 聯繫方式與社群連結（請替換為你的真實帳號） */
  email: "agp1p7@gmail.com",
  instagramUrl: "https://instagram.com/h_m.foto",
  instagramHandle: "@h_m.foto",
  threadsUrl: "",
  lineUrl: "",
  lineId: "",

  /** 關於我頁面設定 */
  about: {
    eyebrow: "About",
    headline: "用紀實的節奏觀看世界，為每個現場保留溫度與呼吸。",
    paragraphs: [
      "我是 Hamilton，常駐於台北與台中之間的獨立攝影師，長期游走於現場活動紀實、人像寫真與街頭攝影。我相信好的影像不需過度雕琢或喧賓奪主，而是像翻開一本安靜的實體畫冊，讓被攝者的神態、空氣裡的濕度與光的走向自己說話。",
      "在活動紀錄中，我習慣退後一步觀察人群與情緒流動，捕捉舞台前後真實卻容易被忽略的瞬間；而在人像與品牌拍攝裡，則偏好以自然光與克制的構圖，讓每個人的性格在沒有壓力的對話中自然顯現。",
      "目前往返台北、台中接案，歡迎各類品牌活動、藝文展覽、音樂現場與個人形象／肖像委託合作，全台與海外行程皆可來信或 IG 私訊討論。",
    ],
  },

  /** 接案詢價表單設定 */
  contact: {
    eyebrow: "Contact",
    headline: "合作與檔期洽詢",
    intro:
      "無論是活動現場紀錄、個人與品牌人像，或單純想聊聊影像創作，都歡迎透過右側表單、來信或 Instagram 聯繫，通常會於 24 小時內回覆。",
    web3formsAccessKey: "bc07e46a-a7bb-4d0b-87de-5159d27e5b7d",
    shootTypes: [
      "活動紀錄 Event Documentary",
      "人像寫真 Portrait Session",
      "品牌／形象合作 Brand Editorial",
      "其他委託與展覽合作 Other",
    ],
  },

  /** SEO Metadata */
  seo: {
    title: "HAMILTON — 活動紀錄・人像寫真・街頭紀實",
    description:
      "常駐台北與台中的攝影師 Hamilton 個人作品集，涵蓋活動紀實、人像寫真與街頭攝影，提供商業活動與個人寫真委託拍攝服務。",
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://agp1p7.github.io/photography-portfolio",
  },
} as const;
