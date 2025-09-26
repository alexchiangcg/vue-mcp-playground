<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from 'vue'

const figmaLink = ref('')  // 使用者貼一般或 embed 都可
const opacity = ref(0.5)
const CustomComp = defineAsyncComponent(() => import('@/samples/Custom.vue'))

const embedSrc = computed(() => {
  const url = figmaLink.value.trim()
  if (!url) return ''
  return url.includes('/embed?')
    ? url
    : `https://www.figma.com/embed?url=${encodeURIComponent(url)}`
})
</script>

<template>
  <div class="grid min-h-dvh grid-cols-1 gap-4 p-4 md:grid-cols-2">
    <div class="rounded-xl border bg-white p-4" style="font-family: var(--font-sans)">
      <h2 class="mb-2 font-medium">實作畫面</h2>
      <div class="rounded-xl border p-4">
        <component :is="CustomComp" />
      </div>
    </div>

    <div class="rounded-xl border bg-white p-4" style="font-family: var(--font-sans)">
      <h2 class="mb-2 font-medium">Figma Frame（疊圖對版）</h2>
      <input v-model="figmaLink" placeholder="貼 Figma 連結（一般或 embed 都可）" class="mb-2 w-full rounded border px-2 py-1" />
      <input type="range" min="0" max="1" step="0.05" v-model.number="opacity" />
      <div class="relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-xl border">
        <iframe v-if="embedSrc" :src="embedSrc" class="absolute inset-0 h-full w-full" :style="{ opacity }"></iframe>
        <p v-else class="p-4 text-sm text-gray-500">在 Figma 選取 Frame → Copy link to selection，貼上即可。</p>
      </div>
    </div>
  </div>
</template>
