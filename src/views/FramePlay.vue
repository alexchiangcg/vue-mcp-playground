<!-- src/views/FramePlay.vue -->
<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'

const ViewComp = defineAsyncComponent(() => import('@/samples/Frame.vue'))

type Preset = 'full' | 'mobile' | 'tablet' | 'desktop'
const preset = ref<Preset>('full')

const containerStyle = computed(() => {
  switch (preset.value) {
    case 'mobile': return { width: '390px' }      // iPhone 15 Pro 寬
    case 'tablet': return { width: '768px' }      // iPad 直
    case 'desktop': return { width: '1280px' }     // 常見設計寬
    default: return { width: '100%' }
  }
})
</script>

<template>
  <div class="min-h-dvh bg-gray-50 text-gray-900 font-sans">
    <!-- 控制列 -->
    <header class="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
      <div class="mx-auto max-w-screen-lg h-14 px-4 flex items-center justify-between">
        <h1 class="text-base font-semibold">Frame Play</h1>
        <div class="flex items-center gap-2 text-sm">
          <label class="text-gray-500">Viewport:</label>
          <select v-model="preset" class="rounded border bg-white px-2 py-1">
            <option value="full">Full</option>
            <option value="mobile">Mobile (390)</option>
            <option value="tablet">Tablet (768)</option>
            <option value="desktop">Desktop (1280)</option>
          </select>
        </div>
      </div>
    </header>

    <!-- 測試舞台：置中顯示、可換寬度 -->
    <main class="mx-auto py-4">
      <div class="mx-auto border bg-white shadow-sm rounded-xl overflow-hidden" :style="containerStyle">
        <!-- 整頁 Frame 元件 -->
        <component :is="ViewComp" />
      </div>

      <!-- 小提示 -->
      <p class="mt-3 text-xs text-gray-500">
        把整頁 Frame 的 .vue 貼到 <code>src/samples/Frame.vue</code>；可切換上方 Viewport 尺寸做對版。
      </p>
    </main>
  </div>
</template>
