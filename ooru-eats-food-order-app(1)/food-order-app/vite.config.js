import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Simple Vite config -- nothing fancy, just the React plugin
export default defineConfig({
  plugins: [react()],
})
