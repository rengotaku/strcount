/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // @ts-expect-error vitest augments UserConfig at runtime; types not merged here.
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
