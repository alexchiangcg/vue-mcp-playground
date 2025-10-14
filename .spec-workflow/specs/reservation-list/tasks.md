# Tasks Document - 訂位列表介面實作

- [ ] 1. 建立 TypeScript 型別定義
  - File: src/samples/Frame2.vue
  - 定義 ReservationStatus, TabType, Reservation, FilterState, TabCounts 介面
  - 確保所有型別完整覆蓋 Figma 設計的欄位
  - Purpose: 建立型別安全基礎，避免執行時錯誤
  - _Leverage: TypeScript 5.8+ 內建型別系統_
  - _Requirements: 1.1, 1.2_
  - _Prompt: Role: TypeScript Developer specializing in Vue 3 and type systems | Task: Create comprehensive TypeScript interfaces for reservation list data structures following requirements 1.1 and 1.2, ensuring all Figma design fields are covered | Restrictions: Use strict TypeScript mode, avoid any type, ensure all optional fields are properly marked with ? | Success: All types compile without errors, full type coverage for all data fields, proper union types for status and tab types_

- [ ] 2. 初始化 Vue 3 Reactive State
  - File: src/samples/Frame2.vue (continue from task 1)
  - 使用 ref 建立 activeTab, searchQuery, showOnlyUnassigned, reservations 狀態
  - 建立 4-6 筆 mock data 測試資料
  - Purpose: 建立元件響應式狀態基礎
  - _Leverage: Vue 3 Composition API (ref, computed)_
  - _Requirements: 1.1, 2.1, 3.1, 4.1_
  - _Prompt: Role: Vue.js Developer with expertise in Composition API | Task: Initialize reactive state using ref for activeTab, searchQuery, showOnlyUnassigned, and reservations following requirements 1.1, 2.1, 3.1, and 4.1, create 4-6 mock reservations with complete data | Restrictions: Use Composition API only (no Options API), ensure reactive state is properly typed, mock data must include all fields from Reservation interface | Success: All state variables are reactive and properly typed, mock data includes diverse scenarios (different statuses, tags, guest counts), state initialization works correctly_

- [ ] 3. 實作 filteredReservations Computed Property
  - File: src/samples/Frame2.vue (continue from task 2)
  - 實作三層過濾邏輯：狀態過濾、搜尋過濾、篩選器過濾
  - 支援姓名、電話、卡號的模糊搜尋
  - Purpose: 提供即時過濾功能，響應使用者互動
  - _Leverage: Vue 3 computed API_
  - _Requirements: 2.1, 3.1, 4.1_
  - _Prompt: Role: Frontend Developer with expertise in data filtering and Vue reactivity | Task: Implement filteredReservations computed property with three-layer filtering (status, search, unassigned toggle) following requirements 2.1, 3.1, and 4.1, support fuzzy search for name/phone/card number | Restrictions: Must use computed (not watch), ensure efficient filtering without unnecessary re-computation, support Chinese character search | Success: Filtering works correctly for all three layers, search is case-insensitive and supports partial matches, performance is acceptable for 100+ reservations_

- [ ] 4. 實作 tabCounts Computed Property
  - File: src/samples/Frame2.vue (continue from task 3)
  - 計算 active, completed, cancelled 三種狀態的訂位數量
  - Purpose: 為標籤顯示提供即時統計數字
  - _Leverage: Vue 3 computed API_
  - _Requirements: 2.2_
  - _Prompt: Role: Frontend Developer with Vue.js expertise | Task: Implement tabCounts computed property to calculate reservation counts for each status (active, completed, cancelled) following requirement 2.2 | Restrictions: Must use computed for reactivity, ensure counts update automatically when reservations change | Success: Counts are accurate for all three statuses, updates automatically when data changes, properly typed as TabCounts interface_

- [ ] 5. 實作 Helper Functions (formatGuestCount, getTagColor)
  - File: src/samples/Frame2.vue (continue from task 4)
  - formatGuestCount: 格式化人數顯示 (例: "2 2 1 (5)")
  - getTagColor: 根據標籤返回對應的 Tailwind class
  - Purpose: 提供資料格式化與樣式對應邏輯
  - _Leverage: TypeScript utility functions_
  - _Requirements: 1.3_
  - _Prompt: Role: Frontend Developer with utility function design expertise | Task: Create helper functions formatGuestCount and getTagColor following requirement 1.3, formatGuestCount should display "adults children infants (wheelchairs)", getTagColor should map tag names to Tailwind CSS classes | Restrictions: Functions must be pure (no side effects), properly typed with TypeScript, handle edge cases (zero counts, unknown tags) | Success: formatGuestCount displays counts correctly with proper spacing, getTagColor returns correct Tailwind classes for all tag types, functions handle edge cases gracefully_

- [ ] 6. 建立 Header 區塊（新增按鈕 + 搜尋列）
  - File: src/samples/Frame2.vue (continue from task 5)
  - 實作頂部 header，包含藍色「新增」按鈕與搜尋輸入框
  - 使用 Tailwind utilities 進行樣式，inline SVG 圖示
  - 搜尋框使用 v-model 綁定 searchQuery
  - Purpose: 提供訂位新增入口與搜尋功能
  - _Leverage: Tailwind CSS v4, Heroicons SVG_
  - _Requirements: 3.1, 6.1_
  - _Prompt: Role: Frontend Developer specializing in Vue and Tailwind CSS | Task: Implement header section with "新增" button (blue background #2877EE, plus icon) and search input (gray background, magnifier icon, placeholder text) following requirements 3.1 and 6.1, use Tailwind v4 utilities and inline SVG icons, bind search input with v-model to searchQuery | Restrictions: Use semantic HTML (<header>), ensure button and input are accessible, use inline SVG (not img tags), follow Figma design colors exactly | Success: Header displays correctly with proper styling, search input updates searchQuery reactively, button has hover effect, layout is responsive_

- [ ] 7. 建立 Tab Navigation（狀態標籤）
  - File: src/samples/Frame2.vue (continue from task 6)
  - 實作三個標籤按鈕：有效(n) / 已完成(n) / 已取消(n)
  - 當前 active tab 顯示藍色底線
  - 點擊標籤切換 activeTab 狀態
  - Purpose: 提供訂位狀態分類切換
  - _Leverage: Tailwind CSS v4, Vue event handling_
  - _Requirements: 2.1, 2.2, 2.3, 2.4_
  - _Prompt: Role: Frontend Developer with expertise in navigation components | Task: Implement tab navigation with three tabs (有效/已完成/已取消) displaying counts from tabCounts following requirements 2.1-2.4, show blue underline for active tab, handle click events to update activeTab | Restrictions: Use semantic HTML (<nav>), ensure keyboard navigation support, use Tailwind for styling, active tab indicator must be visible | Success: Tabs display with correct counts, active tab shows blue underline, clicking tab updates activeTab and refreshes list, keyboard navigation works (Tab/Enter keys)_

- [ ] 8. 建立 Filter Bar（篩選器與開關）
  - File: src/samples/Frame2.vue (continue from task 7)
  - 實作篩選器區塊：左側「只看未排桌(n)」，右側 ON/OFF 開關
  - 開關切換更新 showOnlyUnassigned 狀態
  - Purpose: 提供未排桌訂位的快速篩選
  - _Leverage: Tailwind CSS v4, Vue event handling_
  - _Requirements: 4.1, 4.2, 4.3, 4.4_
  - _Prompt: Role: Frontend Developer with UI component expertise | Task: Implement filter bar with "只看未排桌" label showing unassigned count and ON/OFF toggle switch following requirements 4.1-4.4, toggle updates showOnlyUnassigned state | Restrictions: Use semantic HTML (<section>), toggle must be accessible, use Tailwind for styling, consider using Syncfusion Switch if available | Success: Filter bar displays correctly, unassigned count updates dynamically, toggle switch works and updates state, visual feedback on toggle state change_

- [ ] 9. 建立日期分隔線區塊
  - File: src/samples/Frame2.vue (continue from task 8)
  - 實作日期分隔線：顯示「02/15 01:00 | 6 條清3 | 可確正 2」
  - 使用灰色背景區分
  - Purpose: 提供時間分組的視覺分隔
  - _Leverage: Tailwind CSS v4_
  - _Requirements: 1.6_
  - _Prompt: Role: Frontend Developer with attention to detail | Task: Implement date separator section displaying date/time and status summary following requirement 1.6, use gray background to visually separate groups | Restrictions: Use semantic HTML (<section>), match Figma design exactly, ensure text is properly formatted | Success: Date separator displays correctly with proper styling, background color matches design, text formatting is clear and readable_

- [ ] 10. 建立訂位卡片列表
  - File: src/samples/Frame2.vue (continue from task 9)
  - 實作訂位卡片，顯示所有欄位：時間、顧客、電話、桌號、人數、備註、金額、日期
  - 偶數卡片淺藍背景，逾期取消綠色背景
  - 使用 inline SVG 圖示
  - Purpose: 展示訂位完整資訊
  - _Leverage: Tailwind CSS v4, Heroicons SVG, formatGuestCount, getTagColor_
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_
  - _Prompt: Role: Frontend Developer with expertise in list rendering and Vue | Task: Implement reservation card list displaying all fields (time, customer, phone, tables, guest count, notes, amount, date) following requirements 1.1-1.5, use alternating background colors (even cards light blue), late cancel cards green background, use inline SVG icons and helper functions | Restrictions: Use semantic HTML (<article> for each card), ensure proper accessibility (ARIA labels), use v-for for list rendering, handle empty states gracefully | Success: All cards display correctly with complete information, background colors alternate properly, late cancel cards show green background with confirm button, icons display correctly, hover effects work, layout matches Figma design_

- [ ] 11. 實作響應式設計 - Mobile (390px)
  - File: src/samples/Frame2.vue (continue from task 10)
  - 使用 Tailwind 斷點調整 mobile 佈局
  - 卡片改為垂直堆疊，隱藏次要資訊
  - 字體縮小
  - Purpose: 支援手機裝置操作
  - _Leverage: Tailwind CSS v4 responsive utilities (sm:, md:, lg:)_
  - _Requirements: 5.1_
  - _Prompt: Role: Frontend Developer with responsive design expertise | Task: Implement mobile responsive layout for 390px screens following requirement 5.1, use Tailwind breakpoints to stack cards vertically, hide secondary info, reduce font sizes | Restrictions: Use Tailwind responsive classes only (no custom media queries), ensure all core functionality works on mobile, maintain readability | Success: Layout adapts correctly on 390px screens, cards stack vertically, secondary information is hidden, font sizes are readable, all interactions work on touch devices_

- [ ] 12. 實作響應式設計 - Tablet (768px)
  - File: src/samples/Frame2.vue (continue from task 11)
  - 使用 Tailwind 斷點調整 tablet 佈局
  - 搜尋列佔 50% 寬，卡片壓縮欄位
  - Purpose: 支援平板裝置操作
  - _Leverage: Tailwind CSS v4 responsive utilities (md:, lg:)_
  - _Requirements: 5.2_
  - _Prompt: Role: Frontend Developer with responsive design expertise | Task: Implement tablet responsive layout for 768px screens following requirement 5.2, search bar takes 50% width, compress card fields, wrap notes and amount to second line | Restrictions: Use Tailwind responsive classes, balance information density with readability, maintain visual hierarchy | Success: Layout adapts correctly on 768px screens, search bar sized appropriately, card information is well-organized and readable, important icons remain visible_

- [ ] 13. 實作響應式設計 - Desktop (1280px+)
  - File: src/samples/Frame2.vue (continue from task 12)
  - 維持 Figma 設計的完整橫向佈局
  - 所有資訊單行顯示，hover 效果
  - Purpose: 提供桌面最佳體驗
  - _Leverage: Tailwind CSS v4 responsive utilities (lg:, xl:)_
  - _Requirements: 5.3, 5.4_
  - _Prompt: Role: Frontend Developer with desktop UI expertise | Task: Implement desktop responsive layout for 1280px+ screens following requirements 5.3 and 5.4, maintain full horizontal layout from Figma, all information in single line, add hover effects | Restrictions: Match Figma design exactly, use Tailwind hover utilities, ensure smooth transitions, use truncate for long text | Success: Layout matches Figma design perfectly on desktop, all information displays in single line, hover effects work smoothly, long text is truncated with ellipsis, tooltips show on hover (optional)_

- [ ] 14. 加入 Router 配置
  - File: src/router/index.ts
  - 新增 `/frame2` 路由，指向 Frame2.vue 元件
  - Purpose: 讓使用者可透過路由訪問訂位列表頁面
  - _Leverage: Vue Router 4.x_
  - _Requirements: 6.2_
  - _Prompt: Role: Frontend Developer with Vue Router expertise | Task: Add /frame2 route to router configuration following requirement 6.2, import Frame2 component and add route entry | Restrictions: Follow existing router patterns, ensure route path is consistent, add proper TypeScript types if needed | Success: /frame2 route works correctly, navigates to Frame2 component, router configuration compiles without errors_

- [ ] 15. 加入 Scoped CSS（Scrollbar 客製化）
  - File: src/samples/Frame2.vue (continue from task 13)
  - 客製化 scrollbar 樣式，灰色軌道與滑塊
  - Purpose: 改善滾動條視覺體驗
  - _Leverage: CSS webkit-scrollbar 偽元素_
  - _Requirements: Non-functional requirement - Usability_
  - _Prompt: Role: Frontend Developer with CSS expertise | Task: Add scoped CSS to customize scrollbar appearance with gray track and thumb, border-radius on thumb | Restrictions: Use scoped styles only (not global), ensure scrollbar works across browsers, maintain accessibility | Success: Scrollbar displays with custom styling, gray track and thumb, rounded corners, works in Chrome/Safari/Edge, maintains smooth scrolling_

- [ ] 16. 撰寫單元測試 - Computed Properties
  - File: tests/unit/Frame2.spec.ts
  - 測試 filteredReservations 和 tabCounts 邏輯
  - Purpose: 確保過濾與統計邏輯正確性
  - _Leverage: Vitest, Vue Test Utils_
  - _Requirements: All filtering requirements (2.1, 3.1, 4.1)_
  - _Prompt: Role: QA Engineer with Vue testing expertise | Task: Write unit tests for filteredReservations and tabCounts computed properties covering all filtering scenarios from requirements 2.1, 3.1, and 4.1, use Vitest and Vue Test Utils | Restrictions: Test logic in isolation, mock dependencies, ensure tests are deterministic and fast, cover edge cases | Success: All computed properties tested with good coverage, tests pass consistently, edge cases covered (empty data, special characters in search), test execution time < 1 second_

- [ ] 17. 撰寫單元測試 - Helper Functions
  - File: tests/unit/Frame2.spec.ts (continue from task 16)
  - 測試 formatGuestCount 和 getTagColor 函式
  - Purpose: 確保格式化邏輯正確性
  - _Leverage: Vitest_
  - _Requirements: 1.3_
  - _Prompt: Role: QA Engineer with unit testing expertise | Task: Write unit tests for formatGuestCount and getTagColor helper functions following requirement 1.3, test various input combinations and edge cases | Restrictions: Test functions independently, cover all possible input combinations, test edge cases (zero counts, unknown tags, null values) | Success: Helper functions fully tested, all edge cases covered, tests are clear and maintainable_

- [ ] 18. 撰寫元件測試 - 使用者互動
  - File: tests/component/Frame2.spec.ts
  - 測試標籤切換、搜尋輸入、篩選器開關互動
  - Purpose: 確保使用者互動正確觸發狀態更新
  - _Leverage: Vitest, Vue Test Utils, @testing-library/vue_
  - _Requirements: 2.1, 3.1, 4.1, 6.3_
  - _Prompt: Role: QA Engineer with component testing expertise | Task: Write component tests for user interactions (tab switching, search input, filter toggle) following requirements 2.1, 3.1, 4.1, and 6.3, use Vue Test Utils and Testing Library | Restrictions: Test user behavior not implementation details, ensure tests are maintainable, use async/await for interactions, verify DOM updates | Success: All user interactions tested, tests simulate real user behavior, DOM updates are verified, tests pass reliably_

- [ ] 19. 手動測試 - 無障礙與鍵盤導航
  - File: Manual testing checklist
  - 使用 axe DevTools 檢查無障礙問題
  - 測試鍵盤導航 (Tab / Enter / Esc)
  - 使用螢幕閱讀器測試
  - Purpose: 確保符合 WCAG AA 標準
  - _Leverage: axe DevTools, VoiceOver / NVDA_
  - _Requirements: Non-functional requirement - Usability, Accessibility_
  - _Prompt: Role: QA Engineer with accessibility testing expertise | Task: Perform manual accessibility testing using axe DevTools, test keyboard navigation (Tab/Enter/Esc), test with screen readers (VoiceOver or NVDA), ensure WCAG AA compliance | Restrictions: Must test on actual assistive technologies, document all issues found, provide remediation suggestions | Success: No critical accessibility issues found, all interactive elements keyboard accessible, screen reader announces content correctly, color contrast meets WCAG AA standards_

- [ ] 20. 手動測試 - 跨瀏覽器與裝置測試
  - File: Manual testing checklist
  - 測試 Chrome, Firefox, Safari, Edge
  - 測試手機 (iOS Safari, Android Chrome) 與平板
  - Purpose: 確保跨平台相容性
  - _Leverage: BrowserStack (optional) or physical devices_
  - _Requirements: Non-functional requirement - Browser Compatibility_
  - _Prompt: Role: QA Engineer with cross-browser testing expertise | Task: Perform cross-browser testing on Chrome, Firefox, Safari, and Edge (all 90+), test responsive layouts on mobile (iOS Safari 14+, Android Chrome 90+) and tablet devices | Restrictions: Test on actual browsers/devices or reliable emulators, document browser-specific issues, verify all features work consistently | Success: Component works correctly on all target browsers, responsive layouts display properly on all screen sizes, no browser-specific bugs, touch interactions work on mobile devices_

- [ ] 21. 效能優化 - Lighthouse 測試
  - File: Performance optimization checklist
  - 使用 Chrome DevTools Lighthouse 測量效能指標
  - 確保初始載入 < 1 秒，搜尋響應 < 200ms
  - Purpose: 確保效能需求達標
  - _Leverage: Chrome DevTools Lighthouse, Performance API_
  - _Requirements: Non-functional requirement - Performance_
  - _Prompt: Role: Performance Engineer with web optimization expertise | Task: Use Chrome DevTools Lighthouse to measure performance metrics, ensure initial load < 1 second and search response < 200ms, identify and fix performance bottlenecks | Restrictions: Test with realistic data (100 reservations), measure on typical hardware, consider network throttling, use Performance API for precise measurements | Success: Lighthouse performance score > 90, initial load time < 1 second, search/filter response < 200ms, smooth 60fps animations, no memory leaks detected_

- [ ] 22. 程式碼審查與清理
  - File: src/samples/Frame2.vue
  - 移除 console.log, 未使用的變數
  - 確保程式碼符合 ESLint 規範
  - 加入必要的註解
  - Purpose: 確保程式碼品質與可維護性
  - _Leverage: ESLint, Prettier_
  - _Requirements: Non-functional requirement - Code Architecture_
  - _Prompt: Role: Senior Frontend Developer with code quality expertise | Task: Review Frame2.vue code, remove console.log and unused variables, ensure ESLint compliance, add necessary comments for complex logic, verify code follows project conventions | Restrictions: Do not change functionality, maintain TypeScript strictness, ensure comments are helpful not obvious, follow project style guide | Success: No ESLint errors or warnings, no console.log or unused code, complex logic has clear comments, code is clean and maintainable, passes code review standards_

- [ ] 23. 文件撰寫 - 元件使用說明
  - File: src/samples/Frame2.README.md (optional)
  - 撰寫元件使用說明與 Props/Emits 文件
  - 加入 Storybook 範例（optional）
  - Purpose: 方便團隊成員了解元件使用方式
  - _Leverage: Markdown, Storybook (optional)_
  - _Requirements: Non-functional requirement - Documentation_
  - _Prompt: Role: Technical Writer with frontend documentation expertise | Task: Write comprehensive component documentation including usage guide, props/emits documentation (even though currently none), responsive behavior notes, accessibility considerations, create Storybook stories if available | Restrictions: Keep documentation concise but complete, use code examples, document edge cases and limitations, maintain consistency with project documentation style | Success: Documentation is clear and comprehensive, includes usage examples, responsive behavior documented, accessibility notes included, Storybook stories created if applicable_
