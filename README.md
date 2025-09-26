# Vue MCP Playground (Tailwind v4)

Vue 3 + Vite + Tailwind v4 測試環境，專為 **Figma 設計稿快速轉 Vue 元件**


## 🛠 環境需求

**Node.js**：建議用 nvm 管理（已提供 .nvmrc，Node 22 LTS）

```bash
nvm install
nvm use
```

## ⚡ 快速開始

```bash
# 1. 安裝依賴
npm install

# 2. 啟動開發伺服器
npm run dev   # http://localhost:5173
```

## 🎯 使用流程

### Step 1：設定 Figma MCP（在 VS Code / Cursor）

1. 開 Figma Desktop、選取欲輸出的 Frame / Component
2. 在 IDE 命令面板：**MCP: Add Server** → **HTTP** → `http://127.0.0.1:3845/mcp` → 名稱：**Figma MCP**
3. 之後在聊天/指令視窗用下方「提示詞」呼叫 MCP 即可

### Step 2：產生 Vue 元件 / 整頁

- **元件**貼到 `src/samples/Custom.vue` → 在 `/playground` 頁預覽
- **整頁**貼到 `src/samples/Frame.vue` → 在 `/frame` 頁預覽（可切換寬度）

### Step 3：設計對版（疊圖）尚未測試

進 `/overlay`，貼 Figma 連結：

- 直接貼「Copy link to selection」即可（本頁會自動轉 embed）
- 或自己組：`https://www.figma.com/embed?url=<URL-ENCODED-FIGMA-LINK>`

## 🧠 提示詞（貼給設計師 / codex 類助手 + Figma MCP）

使用前請先選好 Figma 中的目標 Frame / Component，再送出以下提示詞。

### A. 產生「元件」→ `src/samples/Custom.vue`

> **Prompt**
>
> 使用 Figma MCP 取得我目前在 Figma 選取的節點（Frame 或 Component），輸出為 Vue 3 單檔元件：
>
> - `<script setup lang="ts">`、Tailwind v4（CSS-first，禁止產生 `tailwind.config.js`）
> - 不使用外部 UI 套件；語意化 HTML；圖片用 `<img alt="" />` 占位
> - 字體用 `font-sans`（對應 `@theme --font-sans`）；顏色/圓角/間距盡量用 utilities
> - 無法映射的設計數值可用內聯 style，並在註解標出原 Token 名稱
> - 回傳完整檔內容，檔名：`src/samples/Custom.vue`
> - 最後附「自查清單」（字體/色票/間距/陰影/圓角/互動狀態是否匹配）

### B. 產生「整頁 Frame」→ `src/samples/Frame.vue`

> **Prompt**
>
> 使用 Figma MCP 讀取我目前選取的整個 Frame，輸出全頁 Vue 3 單檔元件：
>
> - `<script setup lang="ts">` + Tailwind v4；不使用外部 UI；語意化 HTML
> - 外層請使用可伸縮容器，不固定 viewport（`/frame` 會控制寬度）
> - 圖片 `<img>` 占位；簡單 icon 可 inline SVG
> - 回傳完整檔內容，檔名：`src/samples/Frame.vue`
> - 附 390 / 768 / 1280 的響應式折行與對齊建議（以 Tailwind class 表達）

### C. 只做「差異修正」：微調 `Custom.vue`

> **Prompt**
>
> 比對我選取的設計與現有 `src/samples/Custom.vue` 的差異，只輸出最小必要變更：
>
> - 優先保留 DOM，僅調整 class 或 style
> - 以 diff 說明變更段落，並附上更新後完整檔
> - 列出差異原因（字級/行高/間距/顏色/圓角/陰影）與對應 Tailwind class

### D. 萃取 Tokens → 產生 `@theme` 建議（貼到 `src/assets/main.css`）

> **Prompt**
>
> 萃取我選取的設計 Tokens（色票、字級、半徑、陰影、Spacing），輸出 Tailwind v4 `@theme` 區塊建議：
>
> - 採語義命名：`--color-brand-500`、`--radius-5xl`、`--font-sans`...
> - 每條附註原 Figma 名稱/Token 名/值
> - 給可直接貼入 `src/assets/main.css` 的 `@theme { ... }` 片段
> - 對相近值提出「合併建議」

## 🎨 設計 Token 系統（Tailwind v4 / CSS-first）

在 `src/assets/main.css` 中定義 `@theme`（會自動長出 utilities）：

```css
@theme {
  /* 色彩 */
  --color-brand-500: oklch(0.65 0.16 258);
  --color-primary: #183e81;
  --color-accent: #2877ee;

  /* 字體 */
  --font-sans: "微軟正黑體", "Noto Sans TC", system-ui, sans-serif;

  /* 圓角 */
  --radius-5xl: 1.25rem;

  /* 自訂間距（如需） */
  --spacing-custom: 1.125rem;
}

/* 純 CSS 變數（不會自動成為 utilities） */
:root {
  --custom-shadow: 0 4px 12px rgba(0,0,0,.1);
}
```

**使用示例**：`text-brand-500`、`bg-primary`、`rounded-5xl`、`font-sans`

## 📂 專案結構

```text
src/
├─ assets/
│  └─ main.css          # Tailwind v4 + 設計 tokens
├─ samples/
│  ├─ Custom.vue        # 單一元件貼這裡（/playground）
│  ├─ Frame.vue         # 整頁 Frame 貼這裡（/frame）
│  └─ Example.vue       # 範例元件
├─ views/
│  ├─ Playground.vue    # 元件開發頁面
│  ├─ Overlay.vue       # 設計對版（Figma 疊圖）
│  └─ FramePlay.vue     # 整頁預覽（可切 390 / 768 / 1280 / Full）
└─ App.vue / router / ...
```

## 🚀 開發工作流（建議）

1. **選設計**：在 Figma 選 Frame/Component
2. **產代碼**：用 MCP + 提示詞 → 產出 Custom.vue / Frame.vue
3. **快速測**：`/playground`（元件）、`/frame`（整頁）
4. **疊圖對版**：`/overlay` 貼 Figma 連結（一般或 embed 皆可）
5. **響應式**：在 `/frame` 切換 viewport 比對（390/768/1280/Full）
6. **修差異**：用「差異修正」提示詞微調、再跑一次對版



---
