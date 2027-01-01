import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { vitePluginLicenses } from '../functions/vitePluginLicenses.js'

// https://vite.dev/config/
export const viteFigma = (
  isWatch,
  dirname,
  plugins = []
) => defineConfig(({ mode }) => {
  if (mode === 'development') {
    return {
      plugins: [vue(), ...plugins]
    }
  }

  switch (mode) {
    case 'ui':
      return {
        plugins: [vue(), ...plugins, viteSingleFile(), vitePluginLicenses('html')],
        build: {
          target: 'es2017',
          emptyOutDir: !isWatch
        }
      }
    case 'code':
      return {
        plugins: [vitePluginLicenses('code')],
        build: {
          target: 'es2017',
          emptyOutDir: false,
          rollupOptions: {
            input: {
              code: resolve(dirname, 'src/code.ts')
            },
            output: {
              manualChunks: undefined,
              codeSplitting: false,
              entryFileNames: 'code.js'
            }
          }
        }
      }
  }

  return {}
})
