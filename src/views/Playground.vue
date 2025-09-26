<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'

defineOptions({
  name: 'PlaygroundView'
})

const which = ref<'Example' | 'Custom'>('Example')

const ExampleComponent = defineAsyncComponent(() => import('@/samples/Example.vue'))
const CustomComponent = defineAsyncComponent(() => import('@/samples/Custom.vue'))
</script>

<template>
  <div class="min-h-dvh p-4">
    <div class="mx-auto max-w-[420px] md:max-w-[960px]">
      <header class="mb-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold">Vue MCP Playground</h1>
        <select v-model="which" class="rounded border bg-white px-2 py-1">
          <option>Example</option>
          <option>Custom</option>
        </select>
      </header>

      <section class="rounded-xl border bg-white p-4 shadow-sm" style="font-family: var(--font-sans)">
        <component :is="which === 'Example' ? ExampleComponent : CustomComponent" />
      </section>

      <p class="mt-3 text-sm text-gray-500">
        把 Figma MCP 產生的 .vue 貼到 <code>src/samples/Custom.vue</code>，切到 Custom 預覽。
      </p>
    </div>
  </div>
</template>
