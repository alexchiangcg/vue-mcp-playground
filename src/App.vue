<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-dvh bg-gray-50 text-gray-900 font-sans">
    <!-- 頂部導覽 -->
    <header class="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
      <div class="mx-auto max-w-screen-xl px-4 h-14 flex items-center justify-between">
        <h1 class="text-base font-semibold">Vue MCP Playground</h1>

        <nav class="flex items-center gap-2 text-sm">
          <RouterLink to="/playground" class="rounded px-3 py-1.5 hover:bg-gray-100"
            active-class="bg-gray-900 text-white hover:bg-gray-900">Playground</RouterLink>
          <RouterLink to="/frame" class="rounded px-3 py-1.5 hover:bg-gray-100"
            active-class="bg-gray-900 text-white hover:bg-gray-900">Frame</RouterLink>
          <RouterLink to="/overlay" class="rounded px-3 py-1.5 hover:bg-gray-100"
            active-class="bg-gray-900 text-white hover:bg-gray-900">Overlay</RouterLink>
        </nav>
      </div>
    </header>

    <!-- 內容 -->
    <main class="mx-auto px-4 py-4">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* 可選：若你希望整站用前面在 @theme 定義的中文無襯線字體 */
:host {
  font-family: var(--font-sans);
}
</style>
