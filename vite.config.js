import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 关键配置：base 设为 './'，保证部署到
// https://<username>.github.io/<repo-name>/ 子路径时资源能正确加载
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    open: true
  },
  build: {
    outDir: 'dist'
  }
})
