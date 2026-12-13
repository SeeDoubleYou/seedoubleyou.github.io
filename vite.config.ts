import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      // Every page of the site. Each becomes <name>/index.html in dist/.
      input: {
        main: import.meta.dirname + '/index.html',
        ledwork: import.meta.dirname + '/ledwork/index.html',
      },
    },
  },
})
