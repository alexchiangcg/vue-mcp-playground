import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwind from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // 確保模板編譯支援 HMR
        }
      }
    }),
    vueDevTools(),
    tailwind()
  ],
  server: {
    host: true,  // 允許外部訪問
    port: 5173,
    strictPort: false,  // 如果 port 被占用自動找下一個
    hmr: true,  // 簡化 HMR 設定
    watch: {
      usePolling: true,  // 在某些系統上改善文件監聽
      interval: 100
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
