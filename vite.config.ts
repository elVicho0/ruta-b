import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

/** Corta la construcción si falta la conexión a Supabase o si se coló una clave secreta. */
const revisarEntorno = (): Plugin => ({
  name: 'revisar-entorno',
  apply: 'build',
  configResolved({ mode, envDir }) {
    const env = loadEnv(mode, envDir || process.cwd(), 'VITE_');
    if (!env.VITE_SUPABASE_URL?.startsWith('https://')) throw new Error('VITE_SUPABASE_URL falta o no usa https.');
    if (!env.VITE_SUPABASE_KEY?.startsWith('sb_publishable_')) throw new Error('VITE_SUPABASE_KEY debe ser la clave publicable (sb_publishable_…).');
  }
});

export default defineConfig({
  plugins: [
    revisarEntorno(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Ruta B — Licencia de conducir',
        short_name: 'Ruta B',
        description: 'Estudia para la licencia clase B en Chile: contenido, señales, preguntas y simulacros.',
        lang: 'es-CL',
        theme_color: '#14161a',
        background_color: '#14161a',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'icon-maskable.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'],
        globIgnores: ['compartir.png'], // solo la piden WhatsApp y las redes sociales
        navigateFallback: '/index.html'
      }
    })
  ],
  build: {
    rolldownOptions: {
      output: {
        // Separa librerías y datos para que se cacheen aparte y el primer render no espere todo junto
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'supabase', test: /node_modules[\\/]@supabase[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
            { name: 'senales', test: /src[\\/](data[\\/]senales|components[\\/]senal)[\\/.]/ },
            { name: 'contenido', test: /src[\\/]data[\\/](preguntas|capitulos|detalle|practico)/ }
          ]
        }
      }
    }
  },
  server: { port: 5173 }
});
