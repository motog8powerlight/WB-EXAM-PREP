// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/wb-exam-prep/', // <-- REPLACE with your repo name if different
  plugins: [react()],
})
