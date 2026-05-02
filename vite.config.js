import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Gemini API is called directly from the browser with an API key in the query
// parameter — no proxy needed. The old Claude proxy has been removed.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
})
