# Google Analytics 事件追蹤總覽

**Measurement ID**: `G-C51YGT0TVX`

---

## 頁面追蹤（Page View）

所有頁面皆透過 `gtag('config', ...)` 自動記錄 page_view。

| 頁面 | 路徑 | 檔案 |
|------|------|------|
| 主頁 | `/` | `index.html` |
| 主頁（英文） | `/en/` | `en/index.html` |
| 隱私權政策（中文） | `/privacy/` | `privacy/index.html` |
| 隱私權政策（英文） | `/privacy/en/` | `privacy/en/index.html` |
| 服務條款（中文） | `/terms/` | `terms/index.html` |
| 服務條款（英文） | `/terms/en/` | `terms/en/index.html` |
| 自動續訂說明（中文） | `/subscriptions/` | `subscriptions/index.html` |
| 自動續訂說明（英文） | `/subscriptions/en/` | `subscriptions/en/index.html` |
| Guides Hub — 實用指南 | `/guides/` | `guides/index.html` |
| Guide — 允許完全取用 | `/guides/full-access/` | `guides/full-access/index.html` |
| Guide — iPhone 注音輸入法比較 | `/guides/iphone-zhuyin-keyboard/` | `guides/iphone-zhuyin-keyboard/index.html` |
| Guide — 注音選字不準的檢查方法 | `/guides/iphone-zhuyin-selection-fixes/` | `guides/iphone-zhuyin-selection-fixes/index.html` |
| Guide — 鍵盤震動與觸覺回饋設定 | `/guides/iphone-keyboard-haptics/` | `guides/iphone-keyboard-haptics/index.html` |
| Guide — 書寫工具與 AI 鍵盤怎麼選 | `/guides/apple-intelligence-vs-ai-keyboard/` | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| Guide — iPhone 雙拼輸入 | `/guides/iphone-double-pinyin/` | `guides/iphone-double-pinyin/index.html` |
| Guide — 委婉拒絕訊息範例 | `/guides/iphone-ai-polite-refusal/` | `guides/iphone-ai-polite-refusal/index.html` |
| Guide — Keyly AI 改寫操作教學 | `/guides/how-to-use-keyly-ai-rewrite/` | `guides/how-to-use-keyly-ai-rewrite/index.html` |
| 404 頁面 | `/*` | `404.html` |

`gtag('config', ...)` 自 2026-08-11 起以 hostname 判斷是否執行，只有 `keylyapp.com` 與 `www.keylyapp.com` 會送出 page_view；本機與預覽環境不計入。

---

## 自訂事件（Custom Events）

| 事件名稱 | `event_category` | `event_label` | 觸發位置 | 檔案 |
|---------|-----------------|---------------|---------|------|
| `download_click` | `engagement` | `navbar` | Navbar 立即下載（桌面） | `src/App.tsx` |
| `download_click` | `engagement` | `navbar_mobile` | Navbar 立即下載（手機） | `src/App.tsx` |
| `download_click` | `engagement` | `hero` | Hero 區塊「立即解鎖 AI 智慧輸入」 | `src/App.tsx` |
| `download_click` | `engagement` | `cta_section` | CTA 區塊「立即解鎖 AI 智慧輸入」 | `src/App.tsx` |
| `download_click` | `engagement` | `guide_zhuyin_comparison_top` | 比較頁 Keyly 選項卡內的「免費下載 Keyly」 | `guides/iphone-zhuyin-keyboard/index.html` |
| `download_click` | `engagement` | `guide_zhuyin_comparison_bottom` | 比較頁結尾 CTA「在 App Store 下載 Keyly」 | `guides/iphone-zhuyin-keyboard/index.html` |
| `download_click` | `engagement` | `guide_selection_fixes_bottom` | 選字排查頁結尾 CTA（全頁唯一一個下載 CTA） | `guides/iphone-zhuyin-selection-fixes/index.html` |
| `download_click` | `engagement` | `guide_keyboard_haptics_bottom` | 鍵盤震動頁結尾 CTA（全頁唯一一個下載 CTA） | `guides/iphone-keyboard-haptics/index.html` |
| `download_click` | `engagement` | `guide_apple_intelligence_bottom` | 書寫工具比較頁結尾 CTA（全頁唯一一個下載 CTA） | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| `download_click` | `engagement` | `guide_double_pinyin_bottom` | 雙拼頁結尾 CTA（全頁唯一一個下載 CTA） | `guides/iphone-double-pinyin/index.html` |
| `download_click` | `engagement` | `guide_full_access_bottom` | 完全取用頁結尾 CTA（全頁唯一一個下載 CTA） | `guides/full-access/index.html` |
| `download_click` | `engagement` | `guide_polite_refusal_hero` / `_mid` / `_bottom` | 委婉拒絕頁三段 App Store CTA | `guides/iphone-ai-polite-refusal/index.html` |
| `download_click` | `engagement` | `guide_ai_rewrite_top` / `guide_ai_rewrite_mid` / `guide_ai_rewrite_bottom` | AI 改寫教學頁三段 App Store 下載 CTA | `guides/how-to-use-keyly-ai-rewrite/index.html` |
| `download_click` | `engagement` | `guide_custom_prompt_mid` / `guide_custom_prompt_bottom` | 自訂 Prompt 教學頁兩段 App Store 下載 CTA | `guides/iphone-custom-ai-prompt/index.html` |
| `download_click` | `engagement` | `guide_leave_request_hero` / `_examples` / `_mid` / `_bottom` | 請假訊息頁四段 App Store CTA（`_examples` 在第一個範例卡後，2026-11-12 新增） | `guides/iphone-ai-leave-request/index.html` |
| `cta_view` | `engagement` | 同該 CTA 的 `download_click` 標籤 | CTA 按鈕有 60% 進入視窗時送一次（僅 keylyapp.com；2026-11-12 起所有 Guide 頁與翻譯頁） | `guides/*/index.html` / `translation/index.html` |
| `copy_template` | `engagement` | `leave_sick` / `leave_personal` / `leave_urgent` / `leave_half_day` | 請假訊息頁範例複製成功 | `guides/iphone-ai-leave-request/index.html` |
| `copy_template` | `engagement` | `translation_th` | LINE 翻譯頁泰文指令範本複製成功 | `guides/line-translation/index.html` |
| `download_click` / `cta_view` | `engagement` | `guide_line_id_hero` / `_mid` / `_bottom` | LINE 印尼文翻譯怎麼用頁三段 App Store CTA（2026-11-12 新增） | `guides/line-indonesian-translation/index.html` |
| `download_click` / `cta_view` | `engagement` | `guide_line_vi_hero` / `_mid` / `_bottom` | LINE 越南文翻譯怎麼用頁三段 App Store CTA（2026-11-12 新增） | `guides/line-vietnamese-translation/index.html` |
| `download_click` / `cta_view` | `engagement` | `guide_line_th_hero` / `_mid` / `_bottom` | LINE 泰文翻譯怎麼用頁三段 App Store CTA（2026-11-12 新增） | `guides/line-thai-translation/index.html` |
| `download_click` / `cta_view` | `engagement` | `guide_en_reply_hero` / `_mid` / `_bottom` | 回覆客戶、主管的英文怎麼寫頁三段 App Store CTA（2026-11-12 新增） | `guides/english-work-reply/index.html` |
| `download_click` / `cta_view` | `engagement` | `guide_interview_hero` / `_mid` / `_bottom` | 面試邀約怎麼回覆頁三段 App Store CTA（2026-11-12 新增） | `guides/interview-reply/index.html` |
| `copy_template` | `engagement` | `prompt_line_id` / `prompt_line_vi` / `prompt_line_th` / `prompt_en_reply`、`line_id_1`～`8`、`line_vi_1`～`8`、`line_th_1`～`8`、`en_reply_1`～`8`、`interview_1`～`8` | 五個新 Guide 頁的指令範本與句子複製成功 | `guides/line-*-translation/`、`guides/english-work-reply/`、`guides/interview-reply/` |
| `link_click` | `engagement` | `guide_ai_rewrite` | Hub「Keyly 使用教學」與各 AI 情境頁前往 AI 改寫教學頁 | `guides/index.html` / `guides/*/index.html` |
| `link_click` | `engagement` | `guide_custom_prompt` | Hub 與教學頁前往自訂 Prompt 教學頁 | `guides/index.html` / `guides/how-to-use-keyly-ai-rewrite/index.html` |
| `copy_template` | `engagement` | (範本元素 ID，如 `prompt-story-1`, `prompt-cat-1` 等) | 自訂 Prompt 教學頁範本複製成功 | `guides/iphone-custom-ai-prompt/index.html` |
| `copy_template` | `engagement` | `refusal_extra_work` / `refusal_other_owner` / `refusal_invitation` / `refusal_collaboration` / `refusal_after_hours` | 委婉拒絕頁範例複製成功 | `guides/iphone-ai-polite-refusal/index.html` |
| `faq_click` | `engagement` | (FAQ 題目) | FAQ 問題點擊展開 | `src/App.tsx` / `AppEn.tsx` |
| `section_view` | `engagement` | (區塊 ID) | 區塊可見度（捲動深度追蹤） | `src/App.tsx` / `AppEn.tsx` |
| `feature_click` | `engagement` | (功能標題) | 特色區塊功能卡片點擊 | `src/App.tsx` / `AppEn.tsx` |
| `link_click` | `engagement` | (連結名稱) | 頁尾或其他外部連結點擊 | `src/App.tsx` / `AppEn.tsx` |
| `link_click` | `engagement` | `guides_hub` | 首頁頁尾前往實用指南 Hub | `src/App.tsx` |
| `link_click` | `engagement` | `home_nav_guides` | 中文首頁桌面導覽列前往實用指南 Hub | `src/App.tsx` |
| `link_click` | `engagement` | `home_nav_guides_mobile` | 中文首頁手機選單前往實用指南 Hub | `src/App.tsx` |
| `link_click` | `engagement` | `guides_hub` | 六個 Guide 頁尾前往實用指南 Hub | `guides/*/index.html` |
| `link_click` | `engagement` | `guides_hub` | 中文法務頁（隱私權政策／服務條款／自動續訂說明）頁尾前往實用指南 Hub | `privacy/index.html` / `terms/index.html` / `subscriptions/index.html` |
| `link_click` | `engagement` | `guide_zhuyin_comparison` | Hub「選擇輸入方式」前往注音鍵盤比較頁 | `guides/index.html` |
| `link_click` | `engagement` | `guide_double_pinyin` | Hub「選擇輸入方式」前往雙拼頁 | `guides/index.html` |
| `link_click` | `engagement` | `guide_selection_fixes` | Hub「解決鍵盤問題」前往選字排查頁 | `guides/index.html` |
| `link_click` | `engagement` | `guide_keyboard_haptics` | Hub「解決鍵盤問題」前往鍵盤震動頁 | `guides/index.html` |
| `link_click` | `engagement` | `home_hero_zhuyin_comparison` | 中文首頁 Hero 前往 iPhone 注音鍵盤推薦與比較 | `src/App.tsx` |
| `link_click` | `engagement` | `guide_full_access` | Hub「解決鍵盤問題」前往完全取用說明 | `guides/index.html` |
| `link_click` | `engagement` | `guide_apple_intelligence` | Hub「AI 與寫作功能」前往書寫工具比較頁 | `guides/index.html` |
| `link_click` | `engagement` | `guide_polite_refusal` | Hub「AI 與寫作功能」前往委婉拒絕頁 | `guides/index.html` |
| `link_click` | `engagement` | `guide_double_pinyin` | 注音比較頁前往雙拼頁 | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `guide_zhuyin_comparison` | 選字排查頁方法六前往比較頁 | `guides/iphone-zhuyin-selection-fixes/index.html` |
| `link_click` | `engagement` | `guide_full_access` | 選字排查頁方法六前往完全取用說明 | `guides/iphone-zhuyin-selection-fixes/index.html` |
| `link_click` | `engagement` | `guide_full_access` | 鍵盤震動頁第三方鍵盤段落與 FAQ 前往完全取用說明 | `guides/iphone-keyboard-haptics/index.html` |
| `link_click` | `engagement` | `guide_zhuyin_comparison` | 鍵盤震動頁結尾 CTA 前往比較頁 | `guides/iphone-keyboard-haptics/index.html` |
| `link_click` | `engagement` | `source_apple_keyboard_haptics` | 鍵盤震動頁引用的 Apple 鍵盤聲音／觸覺回饋說明 | `guides/iphone-keyboard-haptics/index.html` |
| `link_click` | `engagement` | `guide_full_access` | 書寫工具比較頁 Keyly 段落與結尾 CTA 前往完全取用說明 | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| `link_click` | `engagement` | `guide_zhuyin_comparison` | 書寫工具比較頁結尾 CTA 前往注音鍵盤比較頁 | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| `link_click` | `engagement` | `source_apple_intelligence_requirements` | 書寫工具比較頁引用的「如何取得 Apple Intelligence」 | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| `link_click` | `engagement` | `source_apple_writing_tools` | 書寫工具比較頁引用的「書寫工具」使用手冊 | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| `link_click` | `engagement` | `source_apple_feature_availability` | 書寫工具比較頁引用的功能特色適用範圍 | `guides/apple-intelligence-vs-ai-keyboard/index.html` |
| `link_click` | `engagement` | `guide_full_access` | 雙拼頁前往完全取用說明 | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `guide_zhuyin_comparison` | 雙拼頁前往注音比較頁 | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `source_apple_shuangpin_mac` | 雙拼頁引用的 Apple「在 Mac 上使用繁體雙拼輸入中文」 | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `source_apple_keyboard_guide` | 雙拼頁引用的 Apple 加入／更改鍵盤說明 | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `source_app_store_irime` | 雙拼頁引用的 iRime App Store | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `source_app_store_cang` | 雙拼頁引用的倉輸入法 App Store | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `source_app_store_shuangpin_practice` | 雙拼頁引用的試試雙拼 App Store | `guides/iphone-double-pinyin/index.html` |
| `link_click` | `engagement` | `lang_switch_en` / `lang_switch_zh` | 頁尾語言切換 | `src/App.tsx` / `AppEn.tsx` |
| `link_click` | `engagement` | `source_apple_keyboard_guide` | 比較頁引用的 Apple 支援文件 | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `source_app_store_keyly` | 比較頁引用的 Keyly App Store | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `source_app_store_gboard` | 比較頁引用的 Gboard App Store | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `source_app_store_panda` | 比較頁引用的胖打注音 App Store | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `source_app_store_superzhuyin` | 比較頁引用的超注音 App Store | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `source_app_store_urkeyboard` | 比較頁引用的 UrKeyboard App Store | `guides/iphone-zhuyin-keyboard/index.html` |
| `link_click` | `engagement` | `source_apple_autocorrect` | 選字排查頁引用的自動修正／預測字詞說明 | `guides/iphone-zhuyin-selection-fixes/index.html` |
| `link_click` | `engagement` | `source_apple_predictive_text` | 選字排查頁引用的預測字詞使用手冊 | `guides/iphone-zhuyin-selection-fixes/index.html` |
| `link_click` | `engagement` | `source_apple_text_replacement` | 選字排查頁引用的替代文字使用手冊 | `guides/iphone-zhuyin-selection-fixes/index.html` |
| `link_click` | `engagement` | `source_apple_support_home` | 選字排查頁指向 Apple 支援首頁 | `guides/iphone-zhuyin-selection-fixes/index.html` |

競品官方連結一律使用既有的 `link_click`，以 `source_` 前綴的 `event_label` 區分產品；不為此新增事件種類。`destination` 參數帶網域。

---

## `rel` 屬性慣例

**指向 Keyly 自己 App Store 頁面的連結，`rel` 一律只寫 `noopener`，不加 `noreferrer`。**

`noreferrer` 會一併抑制 `Referer` 標頭，使 Apple 無法把這次下載歸因為 Web Referrer。安全性由 `noopener` 提供（防止 tabnabbing），移除 `noreferrer` 不影響安全。2026-08-16 已將全站 11 個 Keyly 連結改為只用 `noopener`。

**競品與其他外部連結維持 `noopener noreferrer`**，不需要傳遞來源。目前 13 處。

註：Apple 的 Web Referrer 與 Campaign 資料有隱私門檻（Campaign Link 需至少 5 次 attributed app units 才顯示），因此在下載量提高之前，即使來源傳遞正確也不會出現資料。此變更是前置修正，不是短期可驗證的項目。

---

## App Store Campaign Token（`ct`）分組

2026-12-10 起，指南頁的 `ct` 改成按意圖群集共用，讓每組的歸因下載有機會超過 Apple 的 5 次門檻，並能在 App Store Connect → 行銷活動看到該組的付費人數與收益。單頁的點擊仍以 GA4 `download_click` 的 `event_label` 區分。

| `ct` | 頁面／來源 | 連結方式與 CPP |
|---|---|---|
| `web_line_th` / `reels_th` | `line-thai-translation`、泰文短影音 | 經 `/go/`，自動附帶泰文 CPP（`ppid=b92d02ac-e849-4c1e-8ee7-5f671e331941`） |
| `web_line_vi` / `reels_vi` | `line-vietnamese-translation`、越南文短影音 | 經 `/go/`，自動附帶越南文 CPP（`ppid=943664d0-19a0-494d-bbba-f12be5733c64`） |
| `web_line_en` / `reels_en` | `line-translation`、英文短影音 | 經 `/go/`，自動附帶英文 CPP（`ppid=f9b1ad1a-d36f-4151-9c48-b25f4a7fc808`） |
| `web_line_id` | `line-indonesian-translation` | 經 `/go/?p=web_line_id`，附帶通用翻譯 CPP（`ppid=6cfdeb01-2e1d-425a-9fd0-6a52fd766d97`） |
| `web_translation` | `iphone-translation-keyboard-comparison`、`how-to-use-keyly-clipboard-translation`、`/translation/` | 前 2 頁經 `/go/?p=web_translation`（附帶通用翻譯 CPP `6cfdeb01-...`），`/translation/` 直連 App Store 並帶同組 `ppid` |
| `web_writing` | `english-work-reply`、`interview-reply`、`iphone-ai-polite-refusal`、`iphone-ai-leave-request`、`iphone-ai-elderly-reply`、`iphone-ai-message-summary`、`iphone-custom-ai-prompt`、`how-to-use-keyly-ai-rewrite`、`apple-intelligence-vs-ai-keyboard` | 全數經 `/go/?p=web_writing` |
| `web_zhuyin` | `iphone-zhuyin-keyboard`、`iphone-zhuyin-selection-fixes`、`iphone-double-pinyin`、`full-access`、`iphone-keyboard-haptics` | 全數經 `/go/?p=web_zhuyin` |
| `website_landing` | 首頁與英文首頁 | 直連 App Store |

舊代碼（`guide_line_*`、`guide_tr_compare`、`guide_en_reply`、`guide_interview`、`guide_refusal`、`translation_landing`、`guide_clipboard_translation`）自 2026-12-10 起不再產生新資料。2026-12-17 起 `go/index.html` 的 `cppMap` 將泰／越／英代碼切換至 3 組專屬自訂產品頁 `ppid`（`web_translation` 與 `web_line_id` 維持通用翻譯 CPP），並將全站指南頁剩餘的 App Store 直連統一改走 `/go/`。經 `/go/` 的連結，`go_click` 的 `event_label` 同樣記錄群集代碼。

---

## GA 後台查看方式

- **即時事件**：Reports → Realtime → Events
- **download_click 分析**：Reports → Engagement → Events → 點擊 `download_click`；此事件已於 2026-08-09 設為重要事件
- **頁面流量**：Reports → Engagement → Pages and screens

`event_label` 已於 2026-08-09 註冊為事件範圍自訂維度；註冊後的新事件可用它拆分 navbar、hero 與 CTA 區塊，歷史資料不會回填。研究時的篩選、基準與判讀規則見 [GA4 研究與定期監測方式](analytics/ga4-research-and-monitoring.md)。
