# Design Document - 訂位列表介面

## Overview

訂位列表介面 (Frame2.vue) 採用 Vue 3 單一檔案元件 (SFC) 架構，使用 Composition API + TypeScript 開發。本設計遵循 mobile-first 原則，從小螢幕開始設計，逐步增強至桌面版本。整體架構強調元件職責單一、狀態管理簡潔、效能優化為先。

核心設計理念：
- **響應式優先**：使用 Tailwind CSS v4 utility classes，透過斷點控制不同尺寸的佈局
- **狀態在地化**：使用 Vue 3 reactive 系統管理元件內部狀態，無需外部狀態管理庫
- **語意化標記**：遵循 WCAG 2.1 AA 標準，使用語意化 HTML5 標籤
- **效能優化**：使用 computed properties 優化過濾邏輯，減少不必要的重新渲染

## Steering Document Alignment

### Technical Standards (tech.md)

本設計遵循專案技術標準：
- **Vue 3 Composition API**: 使用 `<script setup lang="ts">` 語法，符合專案現代化框架標準
- **TypeScript 嚴格模式**: 所有型別定義完整，啟用 strict mode
- **Tailwind CSS v4**: 使用 utility-first CSS 框架，與專案樣式標準一致
- **ESLint + Prettier**: 遵循專案程式碼風格規範

### Project Structure (structure.md)

檔案組織遵循專案結構約定：
```
src/
├── samples/
│   └── Frame2.vue          # 訂位列表元件（本次實作）
├── router/
│   └── index.ts            # 路由配置（新增 /frame2 路由）
└── views/
    └── FramePlay.vue       # 父容器（已存在）
```

## Code Reuse Analysis

### Existing Components to Leverage

- **Router 系統** (`src/router/index.ts`): 已有路由架構，直接新增 `/frame2` 路由
- **Tailwind 配置**: 專案已配置 Tailwind v4，可直接使用 utility classes
- **TypeScript 配置**: 專案已設定 TS 5.8+，型別檢查已啟用

### Integration Points

- **FramePlay.vue**: 作為父容器，負責控制 Frame2.vue 的寬度
- **Router**: 透過 Vue Router 導航至訂位列表頁面
- **未來 API 整合**: 預留介面供後端 API 整合（目前使用 mock data）

## Architecture

### 整體架構

```
Frame2.vue (單一檔案元件)
├── <script setup lang="ts">
│   ├── Type Definitions (Reservation, TabType, FilterState, TabCounts)
│   ├── Reactive State
│   │   ├── activeTab: ref<TabType>
│   │   ├── searchQuery: ref<string>
│   │   ├── showOnlyUnassigned: ref<boolean>
│   │   └── reservations: ref<Reservation[]>
│   ├── Computed Properties
│   │   ├── filteredReservations (依 tab/搜尋/篩選過濾)
│   │   └── tabCounts (統計各狀態數量)
│   └── Helper Functions
│       ├── formatGuestCount (格式化人數顯示)
│       └── getTagColor (取得標籤顏色)
├── <template>
│   ├── Header (flex container)
│   │   ├── Button[新增] (藍色按鈕 + 加號 icon)
│   │   └── Input[搜尋] (搜尋框 + 放大鏡 icon)
│   └── Main (flex column container)
│       ├── Nav (狀態標籤)
│       │   ├── Button[有效(6)]
│       │   ├── Button[已完成(2)]
│       │   └── Button[已取消(2)]
│       ├── Section (篩選器)
│       │   ├── Div[只看未排桌(2)]
│       │   └── Toggle[ON/OFF]
│       ├── Section (日期分隔線)
│       │   └── Div[02/15 01:00 | 6 條清3 | 可確正 2]
│       └── Section (訂位列表 - 可滾動)
│           └── Article[] (訂位卡片)
│               ├── Div[時間 + 標籤]
│               ├── Div[顧客資訊 + icons]
│               ├── Div[電話]
│               ├── Div[人數]
│               ├── Div[備註 + 金額 + 日期]
│               └── Div[操作按鈕]
└── <style scoped>
    └── Scrollbar 客製化樣式
```

### Modular Design Principles

1. **Single File Responsibility**: Frame2.vue 僅負責訂位列表的展示與基本互動，不處理 CRUD 操作
2. **Component Isolation**: 所有邏輯封裝在單一元件內，未來可拆分為子元件（Header、FilterBar、ReservationCard）
3. **Service Layer Separation**: 預留 API service 層介面，目前使用 mock data
4. **Utility Modularity**: Helper functions 可未來抽離為 utils（如 `formatters.ts`）

### 資料流向

```mermaid
graph TD
    A[User Input] --> B{Action Type}
    B -->|搜尋| C[Update searchQuery]
    B -->|切換標籤| D[Update activeTab]
    B -->|切換篩選| E[Update showOnlyUnassigned]
    C --> F[filteredReservations Computed]
    D --> F
    E --> F
    F --> G[Re-render List]
    H[reservations ref] --> I[tabCounts Computed]
    I --> J[Update Tab Labels]
```

## Components and Interfaces

### Component 1: Frame2.vue (Main Component)

- **Purpose**: 訂位列表的展示與互動邏輯
- **Interfaces**:
  - Props: 無（獨立頁面元件）
  - Emits: 無（未來可擴充）
- **Dependencies**:
  - Vue 3 (ref, computed, reactive APIs)
  - Tailwind CSS v4 (樣式)
- **Reuses**: 專案現有的 Tailwind 配置、Router 系統

### Internal Blocks (非獨立元件，未來可重構)

#### Block 1: Header
- **Purpose**: 提供新增按鈕與搜尋功能
- **Interfaces**:
  - Input: searchQuery (v-model 雙向綁定)
  - Output: 觸發搜尋過濾
- **可重構為**: `ReservationHeader.vue`

#### Block 2: Tab Navigation
- **Purpose**: 狀態分類切換
- **Interfaces**:
  - Input: activeTab, tabCounts
  - Output: 切換 activeTab 狀態
- **可重構為**: `StatusTabs.vue`

#### Block 3: Filter Bar
- **Purpose**: 篩選未排桌訂位
- **Interfaces**:
  - Input: showOnlyUnassigned
  - Output: 切換篩選狀態
- **可重構為**: `FilterBar.vue`

#### Block 4: Reservation List
- **Purpose**: 訂位卡片列表
- **Interfaces**:
  - Input: filteredReservations
  - Output: 顯示訂位資訊
- **可重構為**: `ReservationList.vue` + `ReservationCard.vue`

## Data Models

### Type Definitions

```typescript
// 訂位狀態類型
type ReservationStatus = 'active' | 'completed' | 'cancelled'

// 標籤類型（與狀態一致）
type TabType = 'active' | 'completed' | 'cancelled'

// 訂位資料結構
interface Reservation {
  id: string                    // 唯一識別碼
  time: string                  // 訂位時間 (HH:mm 格式)
  date: string                  // 訂位日期 (YYYY/MM/DD 格式)
  customerName: string          // 顧客姓名
  phone: string                 // 聯絡電話
  guestCount: {                 // 人數統計
    adults: number              // 成人數
    children: number            // 兒童數
    infants: number             // 嬰兒數
    wheelchairs: number         // 輪椅數
  }
  tables: string[]              // 桌號陣列 (如 ['A00609', 'A00610'])
  tableInfo: string             // 桌位簡稱 (如 'A01 A02')
  tags: string[]                // 標籤陣列 (如 ['預訂', '禮遇', '喚醒'])
  amount: number                // 金額
  notes: string                 // 備註
  status: ReservationStatus     // 訂位狀態
  hasLock: boolean              // 是否鎖定
  isLateCancel?: boolean        // 是否逾期取消
  lateCancelTime?: string       // 逾期取消時間 (HH:mm 格式)
  cardNumber?: string           // 會員卡號 (如 'CRM1234567890')
}

// 篩選狀態
interface FilterState {
  searchQuery: string           // 搜尋關鍵字
  showOnlyUnassigned: boolean   // 是否僅顯示未排桌
  activeTab: TabType            // 當前標籤
}

// 標籤統計
interface TabCounts {
  active: number                // 有效訂位數
  completed: number             // 已完成訂位數
  cancelled: number             // 已取消訂位數
}
```

### State Management

```typescript
// Reactive State
const activeTab = ref<TabType>('active')
const searchQuery = ref<string>('')
const showOnlyUnassigned = ref<boolean>(false)
const reservations = ref<Reservation[]>([
  // Mock data (4-6 筆測試資料)
])

// Computed Properties
const filteredReservations = computed<Reservation[]>(() => {
  return reservations.value
    // 1. 依狀態過濾
    .filter(r => r.status === activeTab.value)
    // 2. 依搜尋關鍵字過濾
    .filter(r => {
      if (!searchQuery.value) return true
      const query = searchQuery.value.toLowerCase()
      return (
        r.customerName.toLowerCase().includes(query) ||
        r.phone.includes(query) ||
        r.cardNumber?.toLowerCase().includes(query) ||
        r.customerName.includes(query) // 支援中文搜尋
      )
    })
    // 3. 依篩選器過濾
    .filter(r => {
      if (!showOnlyUnassigned.value) return true
      return r.tables.length === 0
    })
})

const tabCounts = computed<TabCounts>(() => ({
  active: reservations.value.filter(r => r.status === 'active').length,
  completed: reservations.value.filter(r => r.status === 'completed').length,
  cancelled: reservations.value.filter(r => r.status === 'cancelled').length
}))
```

### Helper Functions

```typescript
// 格式化人數顯示 (例: "2 2 1 (5)")
const formatGuestCount = (count: Reservation['guestCount']): string => {
  const parts: string[] = []
  if (count.adults) parts.push(`${count.adults}`)
  if (count.children) parts.push(`${count.children}`)
  if (count.infants) parts.push(`${count.infants}`)
  if (count.wheelchairs) parts.push(`(${count.wheelchairs})`)
  return parts.join(' ')
}

// 取得標籤顏色
const getTagColor = (tag: string): string => {
  const colorMap: Record<string, string> = {
    '預訂': 'bg-red-500',
    '禮遇': 'bg-red-500',
    '喚醒': 'bg-gray-600'
  }
  return colorMap[tag] || 'bg-gray-500'
}
```

## Error Handling

### Error Scenarios

1. **資料載入失敗**
   - **Handling**: 顯示友善錯誤訊息，提供重新載入按鈕
   - **User Impact**: 看到「無法載入訂位資料，請稍後再試」訊息
   - **實作**: 使用 `try-catch` + `loadingError` ref

2. **搜尋無結果**
   - **Handling**: 顯示「無符合的訂位」訊息
   - **User Impact**: 清楚知道搜尋無結果，非系統錯誤
   - **實作**: 檢查 `filteredReservations.length === 0`

3. **圖示載入失敗**
   - **Handling**: Inline SVG 確保圖示必定顯示
   - **User Impact**: 不受圖片載入影響
   - **實作**: 使用 SVG 而非 `<img>`

4. **輸入驗證**
   - **Handling**: 使用 `v-model.trim` 清除前後空白
   - **User Impact**: 搜尋結果更精準
   - **實作**: `<input v-model.trim="searchQuery">`

## Testing Strategy

### Unit Testing

**測試重點**:
- Computed properties (`filteredReservations`, `tabCounts`)
- Helper functions (`formatGuestCount`, `getTagColor`)
- 狀態更新邏輯

**測試案例**:
```typescript
describe('Frame2.vue', () => {
  describe('filteredReservations', () => {
    it('should filter by active tab', () => {
      // 測試標籤切換過濾
    })

    it('should filter by search query', () => {
      // 測試搜尋過濾（姓名、電話、卡號）
    })

    it('should filter by unassigned toggle', () => {
      // 測試未排桌篩選
    })
  })

  describe('tabCounts', () => {
    it('should count reservations correctly', () => {
      // 測試數量統計
    })
  })

  describe('formatGuestCount', () => {
    it('should format guest count correctly', () => {
      // 測試人數格式化
    })
  })
})
```

### Integration Testing

**測試重點**:
- 標籤切換更新列表
- 搜尋輸入觸發過濾
- 篩選器開關狀態變更

**測試案例**:
```typescript
describe('Frame2.vue Integration', () => {
  it('should update list when tab is clicked', async () => {
    // 點擊標籤，驗證列表更新
  })

  it('should filter list when searching', async () => {
    // 輸入搜尋，驗證即時過濾
  })

  it('should toggle filter when switch is clicked', async () => {
    // 切換開關，驗證篩選效果
  })
})
```

### End-to-End Testing

**測試場景**:
1. 使用者開啟訂位列表頁面
2. 切換至「已完成」標籤
3. 搜尋特定顧客姓名
4. 切換「只看未排桌」篩選器
5. 驗證結果正確顯示

### Accessibility Testing

**測試工具**:
- **axe DevTools**: 自動偵測無障礙問題
- **WAVE**: 色彩對比度檢查
- **鍵盤測試**: 確保所有功能可透過鍵盤操作
- **螢幕閱讀器**: VoiceOver (macOS) / NVDA (Windows) 測試

### Performance Testing

**測試指標**:
- **初始載入**: 使用 Chrome DevTools Lighthouse 測量
- **搜尋響應**: 使用 Performance API 測量 `filteredReservations` 計算時間
- **動畫流暢度**: 使用 Chrome DevTools Performance 面板檢查 FPS

## Responsive Design Strategy

### 390px (Mobile)

**佈局調整**:
- Header: 搜尋列縮小，考慮改為點擊展開
- Tabs: 保持橫向，縮減間距
- 卡片: 改為垂直堆疊
  ```
  [時間 + 標籤]
  [顧客名 + icons]
  [電話]
  [桌號]
  [人數]
  [備註]
  [金額 + 日期]
  ```

**Tailwind 實作**:
```html
<div class="flex flex-col sm:flex-row">
  <!-- Mobile 垂直，Tablet 以上橫向 -->
</div>
```

### 768px (Tablet)

**佈局調整**:
- Header: 搜尋列佔 50% 寬度
- 卡片: 保持橫向，壓縮欄位
  - 第一行: 時間 | 顧客 | 電話 | 人數
  - 第二行: 桌號 | 備註 | 金額

**Tailwind 實作**:
```html
<div class="w-full md:w-1/2">
  <!-- Tablet 以上佔 50% 寬 -->
</div>
```

### 1280px+ (Desktop)

**佈局調整**:
- 維持 Figma 設計的完整橫向佈局
- 所有資訊單行顯示
- 備註文字過長時使用 `truncate`

**Tailwind 實作**:
```html
<div class="hidden lg:block">
  <!-- Desktop 才顯示 -->
</div>
```

## Future Enhancements

1. **元件重構**: 將 Header、Tabs、Filter、Card 拆分為獨立元件
2. **API 整合**: 替換 mock data，整合後端 API
3. **狀態管理**: 若資料複雜度增加，考慮使用 Pinia
4. **虛擬滾動**: 若訂位數量 > 100 筆，使用 vue-virtual-scroller 優化
5. **Syncfusion 整合**: 評估使用 ejs-grid 或 ejs-listview 替代原生實作
