import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// During development, requests to /api and /auth are forwarded to the
// Express backend so the React app and the API share one origin.
const backend = 'http://localhost:5000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': backend,
      '/auth': backend,
    },
  },
  // Unit tests (Vitest + React Testing Library): `npm test`
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    include: ['src/**/*.test.{js,jsx}', 'components/**/*.test.{js,jsx}'],
    css: false,
  },
})
