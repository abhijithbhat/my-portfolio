import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import leetcode from './api/leetcode.ts'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-profile-api',
      configureServer(server) {
        server.middlewares.use('/api/leetcode', leetcode)
      },
      configurePreviewServer(server) {
        server.middlewares.use('/api/leetcode', leetcode)
      },
    },
  ],
})
