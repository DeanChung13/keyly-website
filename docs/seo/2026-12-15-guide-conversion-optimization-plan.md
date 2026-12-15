# Keyly 官網攻略頁下載轉換與 SEO CTR 優化計畫（2026-12-15）

**對應稽核報告**：[2026-12-15-website-app-funnel-audit.md](file:///Users/deanchung/Documents/keyly/docs/reports/2026-12-15-website-app-funnel-audit.md)  
**Taskboard 父任務**：`e84c67fc-1dc7-4c25-9ad4-f0d9d41d53d4`（專案 `keyly-website`）

| 代號 | Taskboard ID | 狀態 | 任務名稱 |
|---|---|---|---|
| **W1** | `2d770a5f-397c-4ee9-b8eb-f09143f1195a` | `todo` | 統一攻略頁 Keyly App Store 連結與 download_click 歸因埋點 |
| **W2** | `d2806840-ec53-44a2-9097-99028864835b` | `todo` | 改版 /guides/iphone-zhuyin-keyboard/ 止血競品外流並提升下載轉換 |
| **W3** | `f014b4b5-8e7d-4b0f-abf3-8c14f121f4bc` | `todo` | 範本類攻略頁（請假／面試）新增複製後引導並上移互動改寫動畫 |
| **W4** | `7713feb7-86c0-4be7-9c3e-dbbf62b2cb10` | `todo` | 優化 /guides/iphone-keyboard-haptics/ 與首頁 Title/Meta 提升 GSC 點擊率 |

**目標**：解決官網高流量攻略頁「有曝光、有 iOS 訪客（69%–70%），但 `download_click` 接近 0」的漏水問題，並放大高曝光頁面的 GSC 點擊率。

---

## 現行頁面基線（`2026-11-16` ～ `2026-12-13`）

| 頁面 | GSC 曝光 / 點擊 (CTR) | GA4 Active Users (iOS 佔比) | `cta_view` | `copy_template` | `download_click` | 目標方向 |
|---|---|---:|---:|---:|---:|---|
| `/guides/iphone-zhuyin-keyboard/` | 4,111 / 302 (7.35%) | 320 (**69%**) | 532 次 | — | 9 *(另漏算 9)* | 補齊埋點＋止血 46 次競品外流 |
| `/guides/iphone-ai-leave-request/` | 5,026 / 150 (2.98%) | 132 (42%) | 261 次 | 12 (9 人) | **0** | 複製後接力引導＋動畫上移 |
| `/guides/iphone-zhuyin-selection-fixes/` | 5,217 / 104 (1.99%) | 122 (**70%**) | 138 次 | — | **0** | 調整定位與 CTA 文案 |
| `/guides/interview-reply/` | 3,227 / 52 (1.61%) | 53 (32%) | 93 次 | 14 (7 人) | **0** | 複製後接力引導＋動畫上移 |
| `/guides/iphone-keyboard-haptics/` | **9,404** / 74 (**0.79%**) | 113 (**73%**) | 126 次 | — | 6 | 優化 Title / Meta 提升 CTR |
| `/` (首頁) | 337 / 18 (5.34%) | 93 | — | — | 17 (16 人) | 強化品牌詞 `keyly` 搜尋摘要 |

---

## 工作拆解

### W1. 統一攻略頁 Keyly App Store 連結與 `download_click` 歸因埋點（P0）
- **問題**：`/guides/iphone-zhuyin-keyboard/index.html`（第 966、1047 行）及其他攻略頁的文字來源連結直接指向 `https://apps.apple.com/tw/app/id6759639348` 且僅呼叫 `trackLink('source_app_store_keyly', ...)`，導致 9 次真實點擊未計入 `download_click` 也缺少 `ct=` 歸因。
- **改動**：
  - 將全站 `guides/*/index.html` 中所有指向 Keyly App Store 的連結統一改用 `/go/?p=<slug>`（或補齊 `?pt=686508&ct=...` 與 `trackDownload(...)`）。
  - 確認 `trackCtaView()` 能正確涵蓋所有主要 Keyly 下載 CTA。
- **驗收**：任何頁面點擊 Keyly App Store 連結皆會觸發 `download_click`（含頁面歸因 label），不再漏計。

### W2. 改版 `/guides/iphone-zhuyin-keyboard/` 止血競品外流並提升下載轉換（P0）
- **問題**：頁面幫超注音（17）、胖打（11）、Gboard（9）、UrKeyboard（9）導流 46 次；「30 秒結論」語氣過於保守，Keyly 差異化功能（AI 潤飾 + 雙向翻譯）視覺展示不足。
- **改動**：
  1. 在「30 秒結論」正下方直接嵌入 Keyly 互動示範動畫，第一屏展現與傳統注音鍵盤的差異。
  2. 比較表與介紹卡中強化 Keyly 專屬「免費下載試用」CTA 按鈕；將競品的 App Store 外連改為純文字來源或收進頁尾折疊參考區，降低首屏/中段外流。
  3. 針對 iOS 手機瀏覽器訪客加入可關閉的底部浮動下載條。
- **驗收**：上線 28 天後，該頁 `download_click` 佔 iOS 訪客比例由 ~2.8% 提升至 ≥ 10%，競品外流點擊明顯下降。

### W3. 範本類攻略頁（請假／面試）新增「複製後接力」並上移互動動畫（P1）
- **問題**：`/guides/iphone-ai-leave-request/` 與 `/guides/interview-reply/` 讀者一進來複製完範本即離開，`download_click` 為 0；`data-rewrite-film` 埋於文末（如第 974 行）。
- **改動**：
  1. 修改 `copyTemplate()` 成功回饋邏輯：點擊「一鍵複製」變為 `✓ 已複製` 時，於該卡片下方展開一行低干擾下載引導（依頁面情境客製文案，並掛上 `trackDownload`）。
  2. 將 `data-rewrite-film` 互動改寫動畫上移至第 1 個範本卡片下方。
  3. 同步調整 `/guides/iphone-zhuyin-selection-fixes/` 的首段導語與 CTA 文案，從「系統設定可解」轉為「內建選字卡頓時，用 Keyly 保留習慣同時獲得 AI 潤飾」。
- **驗收**：3 頁 `download_click` 脫離 0 次，並追蹤複製後展開提示的點擊表現。

### W4. 優化 `/guides/iphone-keyboard-haptics/` 與首頁 Title / Meta 提升 GSC CTR（P1）
- **問題**：`iphone-keyboard-haptics` 擁有全站最高曝光 9,404（平均排名 6.31），CTR 僅 0.79%；品牌詞 `keyly` 曝光 365（排名 2.97），CTR 僅 1.92%。
- **改動**：重寫上述兩頁的 `<title>` 與 `<meta name="description">`，對準搜尋痛點（「iPhone 打字聲音怪怪的／震動設定教學」）與品牌辨識度（「Keyly — iPhone AI 注音鍵盤與即時翻譯」）。
- **驗收**：上線 28 天後觀察 GSC CTR 變化。
