import { defineConfig } from 'vite'
import { nitro } from 'nitro/vite'

import vue from '@vitejs/plugin-vue'
import { cmsUiNitroVitePlugin } from '@dxtmisha/cms-nitro'

export default defineConfig(() => ({
  plugins: [
    vue(),
    cmsUiNitroVitePlugin({
      plugin: false
    }),
    nitro({
      serverDir: './server'
    })
  ],
  build: {
    minify: true,
    cssCodeSplit: true
  }
}))
