<script setup lang="ts">
defineOptions({
  name: 'ExampleCard'
});
</script>
<template>
  <div class="rounded-xl border p-6" style="font-family: var(--font-sans)">
    <h2 class="mb-2 text-lg font-medium text-brand-500">樣板卡片</h2>
    <p class="text-gray-600">把 MCP 產生的 .vue 貼到 <code>src/samples/Custom.vue</code>。</p>
    <button class="mt-4 rounded-5xl bg-brand-500 px-4 py-2 text-white">按鈕</button>
  </div>
</template>
