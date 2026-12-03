import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('@supabase')) return 'supabase-vendor'
          if (id.includes('motion-v') || id.includes('framer-motion') || id.includes('motion-dom')) {
            return 'motion-vendor'
          }
          if (id.includes('gsap') || id.includes('canvas-confetti')) {
            return 'fx-vendor'
          }
          if (id.includes('lucide-vue-next')) return 'icons-vendor'
          if (id.includes('vue') || id.includes('@vue')) return 'vue-vendor'
        },
      },
    },
  },
})
