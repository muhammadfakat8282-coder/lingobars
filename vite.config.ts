import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { landingBody, landingHead } from './scripts/landing.ts'

export default defineConfig({
  // GitHub Pages serves the site from /<repo>/; set BASE=/ for a root domain.
  base: process.env.BASE || '/',
  plugins: [
    react(),
    // The landing page for first-time visitors and search engines (scripts/landing.ts).
    {
      name: 'landing',
      transformIndexHtml: (html) => html.replace('<!--landing-head-->', landingHead()).replace('<!--landing-->', landingBody('tg')),
    },
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'Lingobars',
        short_name: 'Lingobars',
        description: 'Забони англисиро бо барс омӯзед · Учите английский вместе с барсом',
        theme_color: '#12a4a0',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // The whole course (English and Chinese HSK 1–4) ships in the main bundle; keep it precached for offline use.
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        importScripts: ['push-sw.js'],
        // Static pages written after the build (scripts/seo.ts): load them, never the app, when visited.
        navigateFallbackDenylist: [/^\/ru\//, /^\/privacy\//, /^\/hsk\//, /^\/english\//, /^\/words\//, /\.(xml|txt)$/],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            handler: 'CacheFirst',
            options: { cacheName: 'fonts', expiration: { maxEntries: 20, maxAgeSeconds: 31536000 } },
          },
        ],
      },
    }),
  ],
})
