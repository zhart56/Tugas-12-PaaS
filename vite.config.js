import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Konfigurasi Vite untuk aplikasi front-end CloudPioneer.
// Vercel akan otomatis mendeteksi Vite dan menjalankan `npm run build`.
export default defineConfig({
  plugins: [react()],
})