import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(),tailwindcss(),

    
        VitePWA({
          registerType: 'autoUpdate',
    
          manifest: {
            name: 'Aanchal - Personal Safety Assistant',
            short_name: 'Aanchal',
            description: 'Your voice-first personal safety assistant.',
            theme_color: '#e11d48',
            background_color: '#ffffff',
            display: 'standalone',
            start_url: '/',
            icons: [
              {
                src: '/icons/aanchal-192.png',
                sizes: '192x192',
                type: 'image/png'
              },
              {
                src: '/icons/aanchal-512.png',
                sizes: '512x512',
                type: 'image/png'
              }
            ]
          }
        })
  ],
})


