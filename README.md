# Vue MCP Playground (Tailwind v4)

一個超輕量 Vue 3 + Vite + Tailwind v4 的測試場，讓設計師把 Figma Dev Mode MCP 產生的 .vue 元件貼進來就能跑。

## 需求
- Node.js 建議用 nvm 安裝：`nvm install && nvm use`（本倉庫提供 `.nvmrc`，建議 Node 22 LTS）

## 安裝與啟動
```bash
npm i
npm run dev   # http://localhost:5173
```

## 使用方式
1. 在 VS Code/Cursor 啟用 Figma MCP（新增伺服器到 `http://127.0.0.1:3845/mcp`）。
2. 讓助理基於目前選取的 Frame 產生 **Vue 3 + <script setup> + TS + Tailwind** 的單檔元件。
3. 貼到 `src/samples/Custom.vue`，在 `/playground` 頁預覽；或在 `/overlay` 頁用 Figma embed 疊圖對版。

## 設計 Token
- 以 Tailwind v4 的 `@theme` 在 `src/assets/main.css` 定義品牌色、字型、圓角等，直接成為可用的 utilities（例如 `text-brand-500`、`rounded-5xl`）。
- 也可加上自訂 CSS 變數（`:root`）。
