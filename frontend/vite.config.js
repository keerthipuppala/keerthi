import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Forwards /chat to Spring Boot, so no CORS setup is needed in development.
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/chat': 'http://localhost:8080' } },
})
