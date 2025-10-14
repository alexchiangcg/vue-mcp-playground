# Requirements Document - 訂位列表介面

## Introduction

本文件定義訂位列表介面 (Frame2.vue) 的完整功能需求。此介面是餐廳訂位管理系統的核心模組，基於 Figma 設計稿實作，採用 Vue 3 + TypeScript + Tailwind CSS v4 技術棧。

介面目的：
- 提供清晰、即時的訂位資訊展示
- 支援多維度搜尋與篩選
- 適應不同裝置螢幕尺寸
- 提供直覺的使用者體驗

## Alignment with Product Vision

本功能直接支援 product.md 中定義的核心目標：

1. **提升營運效率**：透過即時搜尋與篩選，快速定位訂位資訊
2. **減少人為錯誤**：清晰的視覺設計與狀態分類，降低遺漏率
3. **改善使用體驗**：響應式設計支援行動裝置，隨時隨地操作
4. **效能優化**：採用現代前端技術，確保載入與響應速度

##Requirements

### Requirement 1: 訂位列表顯示

**User Story:** As a 餐廳接待人員, I want 查看所有訂位的完整資訊, so that 我能快速掌握當日座位安排狀況

#### Acceptance Criteria

1. WHEN 頁面載入 THEN 系統 SHALL 顯示「有效」標籤下的所有訂位
2. WHEN 訂位卡片顯示 THEN 系統 SHALL 包含：時間、顧客名稱、電話、桌號、人數統計、金額、日期、備註
3. WHEN 訂位有特殊標籤 THEN 系統 SHALL 使用對應顏色標示（預訂紅色、禮遇紅色、喚醒灰色）
4. IF 訂位已鎖定 THEN 系統 SHALL 顯示鎖頭圖示
5. IF 訂位為逾期取消 THEN 系統 SHALL 顯示綠色背景、確認按鈕與時間戳記

### Requirement 2: 狀態分類管理

**User Story:** As a 餐廳經理, I want 依狀態篩選訂位（有效/已完成/已取消）, so that 我能分別管理不同階段的訂位

#### Acceptance Criteria

1. WHEN 頁面初始化 THEN 系統 SHALL 顯示三個標籤：有效(數量)、已完成(數量)、已取消(數量)
2. WHEN 使用者點擊標籤 THEN 系統 SHALL 切換顯示對應狀態的訂位列表
3. WHEN 標籤切換 THEN 系統 SHALL 在當前標籤下方顯示藍色底線
4. WHEN 訂位資料變更 THEN 系統 SHALL 即時更新各標籤的數量統計

### Requirement 3: 搜尋功能

**User Story:** As a 訂位人員, I want 搜尋特定顧客的訂位記錄, so that 我能快速找到並確認顧客資訊

#### Acceptance Criteria

1. WHEN 使用者輸入搜尋關鍵字 THEN 系統 SHALL 即時過濾符合的訂位
2. WHEN 搜尋執行 THEN 系統 SHALL 支援姓名、卡號、手機、Email 四種查詢方式
3. IF 搜尋無結果 THEN 系統 SHALL 顯示「無符合的訂位」訊息
4. WHEN 搜尋框清空 THEN 系統 SHALL 恢復顯示所有訂位

### Requirement 4: 篩選功能

**User Story:** As a 外場服務生, I want 快速找出未排桌的訂位, so that 我能優先處理這些訂位

#### Acceptance Criteria

1. WHEN 頁面載入 THEN 系統 SHALL 顯示「只看未排桌」篩選器與 ON/OFF 開關
2. WHEN 使用者切換開關 THEN 系統 SHALL 即時更新顯示結果
3. IF 開關為 ON THEN 系統 SHALL 僅顯示 tables 陣列為空的訂位
4. WHEN 篩選啟用 THEN 系統 SHALL 顯示符合條件的訂位數量

### Requirement 5: 響應式設計

**User Story:** As a 行動裝置使用者, I want 在手機上也能清楚看到訂位列表, so that 我能隨時隨地處理訂位

#### Acceptance Criteria

1. WHEN 螢幕寬度 <= 390px THEN 系統 SHALL 採用垂直堆疊佈局，隱藏次要資訊
2. WHEN 螢幕寬度 768px THEN 系統 SHALL 壓縮欄位寬度，折行顯示備註與金額
3. WHEN 螢幕寬度 >= 1280px THEN 系統 SHALL 顯示完整橫向佈局，所有資訊單行顯示
4. WHEN 佈局變更 THEN 系統 SHALL 保持功能完整性（搜尋、篩選、標籤切換皆可正常運作）

### Requirement 6: 互動操作

**User Story:** As a 餐廳人員, I want 快速新增訂位與查看詳情, so that 我能高效管理訂位

#### Acceptance Criteria

1. WHEN 頁面載入 THEN 系統 SHALL 在頂部左側顯示「新增」按鈕
2. WHEN 使用者點擊新增按鈕 THEN 系統 SHALL 觸發新增訂位流程（本階段暫不實作）
3. WHEN 滑鼠移至訂位卡片 THEN 系統 SHALL 顯示 hover 效果（背景色變化）
4. WHEN 訂位卡片顯示 THEN 系統 SHALL 在右側顯示三點選單按鈕（暫不實作下拉功能）

## Non-Functional Requirements

### Code Architecture and Modularity

- **Single Responsibility Principle**: Frame2.vue 僅負責訂位列表展示，不處理訂位的 CRUD 操作
- **Modular Design**: TypeScript interfaces 獨立定義，computed properties 職責單一
- **Dependency Management**: 最小化外部依賴，優先使用 Vue 3 內建 API
- **Clear Interfaces**: 明確定義 Reservation、FilterState、TabCounts 等型別

### Performance

- **初始載入**: 列表初始載入時間 < 1 秒（100 筆訂位內）
- **搜尋響應**: 搜尋與篩選響應時間 < 200ms
- **動畫流暢度**: 標籤切換、卡片 hover 動畫維持 60fps
- **記憶體使用**: 單頁應用記憶體佔用 < 50MB

### Security

- **輸入驗證**: 所有搜尋輸入需清理特殊字元，防止 XSS 攻擊
- **資料保護**: 顧客電話部分遮罩顯示（非本階段需求，未來擴充）
- **權限控制**: 不同角色可見不同操作按鈕（非本階段需求，未來擴充）

### Reliability

- **錯誤處理**: 資料載入失敗時顯示友善錯誤訊息
- **降級處理**: 圖示載入失敗時使用文字替代
- **容錯機制**: 搜尋與篩選遇到異常資料不應導致系統崩潰

### Usability

- **語意化 HTML**: 使用 `<header>`、`<main>`、`<section>`、`<nav>`、`<article>` 等標籤
- **ARIA 標籤**: 按鈕、輸入框、導航元素提供完整 ARIA 屬性
- **鍵盤導航**: 支援 Tab / Enter / Esc 鍵操作
- **色彩對比**: 文字與背景對比度符合 WCAG AA 標準（最少 4.5:1）
- **觸控友善**: 按鈕與可點擊區域最小尺寸 44x44px

### Technology Stack

- **框架**: Vue 3.5+ (Composition API with `<script setup>`)
- **語言**: TypeScript 5.8+
- **樣式**: Tailwind CSS v4.1+
- **UI 元件**: 優先評估 Syncfusion Vue 元件（如 DataGrid、ListView、Switch）
- **圖示**: Inline SVG (來自 Heroicons 或 Figma 設計)
- **字體**: Roboto (font-family: sans-serif)

### Browser Compatibility

- **桌面瀏覽器**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **行動瀏覽器**: iOS Safari 14+, Chrome for Android 90+
- **不支援**: Internet Explorer 11 及以下版本

### Accessibility Compliance

- **標準**: WCAG 2.1 Level AA
- **螢幕閱讀器**: 支援 VoiceOver (macOS), NVDA (Windows), TalkBack (Android)
- **鍵盤操作**: 所有功能可透過鍵盤完成
- **焦點管理**: 清晰的焦點指示器，邏輯順序的焦點流動
