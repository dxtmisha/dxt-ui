import { defineConfig } from 'vite'
import { nitro } from 'nitro/vite'

import vue from '@vitejs/plugin-vue'
import { uiD1VitePlugin } from '@dxtmisha/d1/plugin'
import { vitePluginLicenses } from '@dxtmisha/configuration/vitePluginLicenses'

export default defineConfig(() => ({
  plugins: [
    vitePluginLicenses(),
    uiD1VitePlugin(),
    vue(),
    nitro({
      publicAssets: [{ dir: '../d1/licenses', baseURL: '/licenses' }],
      serverDir: './server'
    })
  ],
  build: {
    minify: true,
    cssCodeSplit: true
  }
}))
