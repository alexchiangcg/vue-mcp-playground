<script setup lang="ts">
defineOptions({
  name: 'FramePage'
});
</script>

<template>
  <div class="min-h-screen bg-[#f4f5f7] flex flex-col">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200 px-4 py-3 md:px-8">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-2">
          <!-- Logo -->
          <div class="flex items-center">
            <div class="w-[159px] h-[41px] relative overflow-hidden">
              <!-- Logo SVG placeholder - 德安 logo -->
              <svg class="w-full h-full" viewBox="0 0 159 41" fill="none">
                <rect width="159" height="41" fill="#183E81" rx="4" />
                <text x="10" y="26" fill="white" font-family="serif" font-size="16" font-weight="bold">德安大飯店</text>
              </svg>
            </div>
          </div>
        </div>

        <!-- User Avatar -->
        <div class="w-8 h-8 rounded-full bg-gray-300 overflow-hidden">
          <svg class="w-full h-full" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#e5e7eb" />
            <path
              d="M16 16c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z"
              fill="#9ca3af" />
          </svg>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <div class="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:px-8">
      <div class="flex flex-col lg:flex-row gap-4 md:gap-6">

        <!-- Sidebar -->
        <aside class="w-full lg:w-[270px] shrink-0">
          <!-- User Info Card -->
          <div class="bg-[#183e81] rounded p-6 mb-4 text-center relative">
            <div class="w-16 h-16 rounded-full bg-gray-300 mx-auto mb-4 overflow-hidden">
              <svg class="w-full h-full" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="32" fill="#e5e7eb" />
                <path
                  d="M32 32c4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8 3.6 8 8 8zm0 4c-5.3 0-16 2.7-16 8v4h32v-4c0-5.3-10.7-8-16-8z"
                  fill="#9ca3af" />
              </svg>
            </div>
            <h3 class="text-white text-xl font-bold">新朋友</h3>

            <!-- Edit Icon -->
            <div class="absolute top-4 right-4">
              <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
            </div>
          </div>

          <!-- Menu -->
          <div class="bg-white rounded shadow-sm overflow-hidden">
            <nav class="space-y-0">
              <a href="#"
                class="flex items-center gap-3 px-6 py-4 text-gray-700 hover:bg-gray-50 border-b border-gray-100">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M20 4H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 6H4V6h16v4zm-8 2H4c-1.1 0-2 .9-2 2v4c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-4c0-1.1-.9-2-2-2zm0 6H4v-4h8v4z" />
                </svg>
                <span>會員卡</span>
              </a>

              <a href="#"
                class="flex items-center gap-3 px-6 py-4 text-gray-700 hover:bg-gray-50 border-b border-gray-100">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                </svg>
                <span>變更密碼</span>
              </a>

              <a href="#"
                class="flex items-center gap-3 px-6 py-4 text-[#2877ee] bg-blue-50 border-r-4 border-[#2877ee]">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
                </svg>
                <span>預訂紀錄</span>
              </a>

              <a href="#"
                class="flex items-center gap-3 px-6 py-4 text-gray-700 hover:bg-gray-50 border-b border-gray-100">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.9 1 3 1.9 3 3V7H21V9ZM12 8C13.1 8 14 8.9 14 10C14 11.1 13.1 12 12 12C10.9 12 10 11.1 10 10C10 8.9 10.9 8 12 8Z" />
                </svg>
                <span>管理登入方式</span>
              </a>
            </nav>

            <div class="p-4 border-t border-gray-200">
              <button
                class="w-full px-4 py-2 border border-[#2877ee] text-[#2877ee] rounded hover:bg-blue-50 transition-colors">
                前往線上預訂
              </button>
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 min-w-0">
          <div class="bg-white rounded-lg shadow-sm p-6">
            <!-- Page Title -->
            <h1 class="text-2xl font-bold text-[#183e81] mb-10">預訂紀錄</h1>

            <!-- Tabs -->
            <div class="border-b border-gray-300 mb-6">
              <nav class="flex space-x-8">
                <button class="pb-3 px-3 border-b-2 border-[#2877ee] text-[#2877ee] text-lg font-medium">
                  未來
                </button>
                <button
                  class="pb-3 px-3 border-b-2 border-transparent text-gray-600 text-lg font-medium hover:text-gray-900">
                  過去
                </button>
                <button
                  class="pb-3 px-3 border-b-2 border-transparent text-gray-600 text-lg font-medium hover:text-gray-900">
                  已取消
                </button>
              </nav>
            </div>

            <!-- Booking Records -->
            <div class="space-y-8">

              <!-- 2024/09/09 -->
              <div>
                <h2 class="text-xl font-bold text-[#183e81] mb-4">2024/09/09</h2>

                <!-- Order 1 -->
                <div class="border border-gray-200 rounded mb-4 overflow-hidden">
                  <div class="bg-[#183e81] text-white px-4 py-2 text-base">
                    <span>訂單編號：00000825</span>
                  </div>

                  <!-- Room 1 -->
                  <div class="flex flex-col sm:flex-row border-b border-gray-300">
                    <div class="w-full sm:w-[222px] h-[125px] bg-gray-100 flex items-center justify-center">
                      <svg class="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                        <path
                          d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                      </svg>
                    </div>
                    <div class="flex-1 p-5">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2 mb-2">
                          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path
                              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <h3 class="text-xl font-bold text-[#183e81]">德安大飯店-台北林森館</h3>
                        </div>
                        <p class="text-gray-700"><span class="text-gray-600">房型：</span>標準單人房</p>
                        <p class="text-gray-700"><span class="text-gray-600">間數：</span>1</p>
                        <p class="text-gray-700"><span class="text-gray-600">入住日期：</span>2024/09/09</p>
                        <p class="text-gray-700"><span class="text-gray-600">退房日期：</span>2024/09/11</p>
                      </div>
                    </div>
                  </div>

                  <!-- Room 2 -->
                  <div class="flex flex-col sm:flex-row">
                    <div class="w-full sm:w-[222px] h-[125px] bg-gray-200">
                      <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=222&h=125&fit=crop"
                        alt="Hotel room" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex-1 p-5">
                      <div class="space-y-1">
                        <div class="flex items-center gap-2 mb-2">
                          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path
                              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <h3 class="text-xl font-bold text-[#183e81]">德安大飯店-台北林森館</h3>
                        </div>
                        <p class="text-gray-700"><span class="text-gray-600">房型：</span>標準單人房</p>
                        <p class="text-gray-700"><span class="text-gray-600">間數：</span>2</p>
                        <p class="text-gray-700"><span class="text-gray-600">入住日期：</span>2024/09/10</p>
                        <p class="text-gray-700"><span class="text-gray-600">退房日期：</span>2024/09/16</p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Order 2 -->
                <div class="border border-gray-200 rounded mb-4 overflow-hidden">
                  <div class="bg-[#183e81] text-white px-4 py-2 text-base">
                    <span>訂單編號：00000826</span>
                  </div>

                  <div class="flex flex-col sm:flex-row">
                    <div class="w-full sm:w-[222px] h-[125px] bg-gray-200">
                      <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=222&h=125&fit=crop"
                        alt="Hotel room" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex-1 p-5">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2 mb-2">
                          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path
                              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <h3 class="text-xl font-bold text-[#183e81]">德安大飯店-台北大安館</h3>
                        </div>
                        <p class="text-gray-700"><span class="text-gray-600">房型：</span>標準單人房</p>
                        <p class="text-gray-700"><span class="text-gray-600">間數：</span>1</p>
                        <p class="text-gray-700"><span class="text-gray-600">入住日期：</span>2024/09/09</p>
                        <p class="text-gray-700"><span class="text-gray-600">退房日期：</span>2024/09/11</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 2024/08/24 -->
              <div>
                <h2 class="text-xl font-bold text-[#183e81] mb-4">2024/08/24</h2>

                <div class="border border-gray-200 rounded mb-4 overflow-hidden">
                  <div class="bg-[#183e81] text-white px-4 py-2 text-base">
                    <span>訂單編號：00000411</span>
                  </div>

                  <div class="flex flex-col sm:flex-row">
                    <div class="w-full sm:w-[222px] h-[125px] bg-gray-200">
                      <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=222&h=125&fit=crop"
                        alt="Hotel room" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex-1 p-5">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2 mb-2">
                          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path
                              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <h3 class="text-xl font-bold text-[#183e81]">德安大飯店-新竹館</h3>
                        </div>
                        <p class="text-gray-700"><span class="text-gray-600">房型：</span>標準單人房</p>
                        <p class="text-gray-700"><span class="text-gray-600">間數：</span>1</p>
                        <p class="text-gray-700"><span class="text-gray-600">入住日期：</span>2024/08/24</p>
                        <p class="text-gray-700"><span class="text-gray-600">退房日期：</span>2024/08/26</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 2024/07/16 -->
              <div>
                <h2 class="text-xl font-bold text-[#183e81] mb-4">2024/07/16</h2>

                <div class="border border-gray-200 rounded mb-4 overflow-hidden">
                  <div class="bg-[#183e81] text-white px-4 py-2 text-base">
                    <span>訂單編號：00000206</span>
                  </div>

                  <div class="flex flex-col sm:flex-row">
                    <div class="w-full sm:w-[222px] h-[125px] bg-gray-200">
                      <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=222&h=125&fit=crop"
                        alt="Hotel room" class="w-full h-full object-cover" />
                    </div>
                    <div class="flex-1 p-5">
                      <div class="space-y-2">
                        <div class="flex items-center gap-2 mb-2">
                          <svg class="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path
                              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <h3 class="text-xl font-bold text-[#183e81]">德安大飯店-宜蘭礁溪館</h3>
                        </div>
                        <p class="text-gray-700"><span class="text-gray-600">房型：</span>標準單人房</p>
                        <p class="text-gray-700"><span class="text-gray-600">間數：</span>1</p>
                        <p class="text-gray-700"><span class="text-gray-600">入住日期：</span>2024/07/16</p>
                        <p class="text-gray-700"><span class="text-gray-600">退房日期：</span>2024/07/20</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div class="flex items-center justify-end gap-5 py-4 mt-8">
              <button class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6 1.41-1.41z" />
                  <path d="M6 6h2v12H6z" />
                </svg>
              </button>

              <button class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </button>

              <div class="flex gap-1">
                <button
                  class="w-[30px] h-[30px] flex items-center justify-center bg-[#2877ee] text-white rounded text-base">1</button>
                <button
                  class="w-[30px] h-[30px] flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-base">2</button>
                <button
                  class="w-[30px] h-[30px] flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-base">3</button>
                <button
                  class="w-[30px] h-[30px] flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-base">4</button>
                <button
                  class="w-[30px] h-[30px] flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded text-base">5</button>
              </div>

              <button class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>

              <button class="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6-1.41 1.41z" />
                  <path d="M16 6h2v12h-2z" />
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-white border-t border-gray-300 px-4 py-6 md:px-8">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <button
            class="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded text-gray-800 hover:bg-gray-50">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.33-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.33.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" />
            </svg>
            <span>繁體中文</span>
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </button>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-2 text-sm text-gray-500">
          <p>Copyright © 2023 Athena Information Systems.</p>
          <div class="flex gap-2">
            <span>此網站服務由德安資訊股份有限公司提供</span>
            <a href="#" class="underline hover:text-gray-700">服務條款</a>
            <a href="#" class="underline hover:text-gray-700">隱私權政策</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ===== 響應式設計建議 - 390px / 768px / 1280px ===== */

/* === 色彩變數 === */
:root {
  --color-primary: #183e81;
  --color-accent: #2877ee;
  --color-bg-main: #f4f5f7;
  --color-border: #d4d4d4;
  --color-text-default: #333333;
  --color-grey-500: #b4b4b4;
}

/* === 基礎樣式 === */
* {
  transition: all 0.2s ease-in-out;
}

/* === Mobile First (390px 以下) === */
@media (max-width: 390px) {

  /* 容器緊縮間距 */
  .max-w-7xl {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }

  /* Logo 適應小螢幕 */
  header .w-\[159px\] {
    width: 8rem;
    /* w-32 */
    height: auto;
  }

  /* 字體大小調整 */
  h1 {
    font-size: 1.25rem;
    /* text-xl */
    line-height: 1.75rem;
  }

  h2 {
    font-size: 1.125rem;
    /* text-lg */
    line-height: 1.75rem;
  }

  h3 {
    font-size: 1rem;
    /* text-base */
    line-height: 1.5rem;
  }

  /* 卡片內邊距調整 */
  .p-6 {
    padding: 1rem;
  }

  .px-6 {
    padding-left: 1rem;
    padding-right: 1rem;
  }

  .py-4 {
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
  }

  /* Tab 間距調整 */
  nav.flex.space-x-8 {
    gap: 1rem;
    /* space-x-4 */
  }

  /* 房間圖片在手機端全寬 */
  .sm\:w-\[222px\] {
    width: 100%;
    height: 8rem;
  }

  /* 分頁按鈕調整 */
  .flex.gap-1 button {
    width: 2rem;
    height: 2rem;
    font-size: 0.875rem;
  }
}

/* === Tablet (768px 到 1279px) === */
@media (min-width: 768px) and (max-width: 1279px) {

  /* Header 增加內邊距 */
  header {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  /* 主要內容區域 */
  .flex-1.max-w-7xl {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  /* Sidebar 與主內容垂直排列，增加間距 */
  .flex.flex-col.lg\:flex-row {
    flex-direction: column;
    gap: 1.5rem;
  }

  /* Sidebar 在 tablet 全寬 */
  aside {
    width: 100%;
  }

  /* 房間資訊卡片橫向布局 */
  .flex.flex-col.sm\:flex-row {
    flex-direction: row;
  }

  .sm\:w-\[222px\] {
    width: 12rem;
    /* w-48 */
    height: 8rem;
    /* h-32 */
    flex-shrink: 0;
  }

  /* 主要內容區域間距 */
  .gap-4.md\:gap-6 {
    gap: 1.5rem;
  }
}

/* === Desktop (1280px 以上) === */
@media (min-width: 1280px) {

  /* Header 完整內邊距 */
  header {
    padding-left: 2rem;
    padding-right: 2rem;
  }

  /* 主要內容區域 */
  .flex-1.max-w-7xl {
    padding-left: 2rem;
    padding-right: 2rem;
  }

  /* 完整桌面布局 - Sidebar 與主內容並排 */
  .flex.flex-col.lg\:flex-row {
    flex-direction: row;
    gap: 1.5rem;
  }

  /* Sidebar 固定寬度 */
  aside.lg\:w-\[270px\] {
    width: 270px;
    flex-shrink: 0;
  }

  /* 房間圖片恢復設計稿尺寸 */
  .sm\:w-\[222px\] {
    width: 222px;
    height: 125px;
  }
}

/* === 交互效果增強 === */
button:focus,
a:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
}

button:hover {
  transform: translateY(-1px);
}

nav a:hover {
  background-color: #f9fafb;
}

/* === 自定義滾動條 === */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* === 圖片響應式處理 === */
img {
  max-width: 100%;
  height: auto;
}

/* === 文字截斷處理 === */
.truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* === 載入動畫 === */
@keyframes pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* === 無障礙設計 === */
/* 高對比度模式支援 */
@media (prefers-contrast: high) {

  button,
  a {
    border: 2px solid currentColor;
  }
}

/* 減少動畫偏好 */
@media (prefers-reduced-motion: reduce) {

  *,
  ::before,
  ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* === 列印樣式 === */
@media print {
  .no-print {
    display: none !important;
  }

  * {
    color: black !important;
    background: white !important;
  }

  /* 分頁符控制 */
  .page-break {
    page-break-before: always;
  }
}

/* === 特殊響應式調整 === */
/* 超小手機 (360px 以下) */
@media (max-width: 360px) {
  .text-xl {
    font-size: 1rem;
  }

  .px-4 {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }

  nav.flex button {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
}

/* 大螢幕 (1920px 以上) */
@media (min-width: 1920px) {
  .max-w-7xl {
    max-width: 1536px;
    /* 限制最大寬度 */
  }
}

/* === 容器查詢支援 (實驗性) === */
@container (max-width: 400px) {
  .container-responsive {
    font-size: 0.875rem;
  }
}
</style>
