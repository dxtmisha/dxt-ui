import { describe, expect, expectTypeOf, it } from 'vitest'
import type { Nitro } from 'nitro/types'

import { cmsUiNitroVitePlugin } from '../cmsUiNitroVitePlugin'
import {
  CMS_NITRO_HANDLER_ID,
  CMS_NITRO_PLUGIN_ID,
  type CmsNitroVitePlugin
} from '../../types/cmsNitroTypes'

describe('cmsUiNitroVitePlugin', () => {
  describe('Standard functional requirements', () => {
    it('registers @dxtmisha/cms-nitro/handler catch-all route, runtime plugin, and runtimeConfig.cms', async () => {
      const plugin = cmsUiNitroVitePlugin()

      expect(plugin.name).toBe('cms-ui-nitro-vite-plugin')
      expectTypeOf(plugin).toEqualTypeOf<CmsNitroVitePlugin>()

      const mockNitro = {
        options: {
          runtimeConfig: {} as Nitro['options']['runtimeConfig'],
          handlers: [] as Nitro['options']['handlers'],
          plugins: [] as Nitro['options']['plugins']
        }
      }

      await plugin.nitro.setup(mockNitro as Nitro)

      expect(mockNitro.options.runtimeConfig.cms).toEqual({
        basePath: '/api/cms'
      })
      expect(mockNitro.options.handlers).toEqual([
        {
          route: '/api/cms/**',
          handler: CMS_NITRO_HANDLER_ID
        }
      ])
      expect(mockNitro.options.plugins).toEqual([CMS_NITRO_PLUGIN_ID])
    })
  })

  describe('Path normalization, runtimeConfig merge, and edge cases', () => {
    it.each([
      { input: '/custom/cms', expectedRoute: '/custom/cms/**', expectedBasePath: '/custom/cms' },
      { input: '/custom/cms/', expectedRoute: '/custom/cms/**', expectedBasePath: '/custom/cms' },
      { input: 'custom/cms///', expectedRoute: '/custom/cms/**', expectedBasePath: '/custom/cms' },
      { input: '/', expectedRoute: '/**', expectedBasePath: '/' },
      { input: '', expectedRoute: '/api/cms/**', expectedBasePath: '/api/cms' },
      { input: '   ', expectedRoute: '/api/cms/**', expectedBasePath: '/api/cms' }
    ])('normalizes basePath $input -> $expectedRoute', async ({ input, expectedRoute, expectedBasePath }) => {
      const plugin = cmsUiNitroVitePlugin({ basePath: input })
      const mockNitro = {
        options: {
          runtimeConfig: {} as Nitro['options']['runtimeConfig'],
          handlers: [] as Nitro['options']['handlers']
        }
      }

      await plugin.nitro.setup(mockNitro as Nitro)

      expect(mockNitro.options.handlers[0]?.route).toBe(expectedRoute)
      expect(mockNitro.options.runtimeConfig.cms).toEqual({
        basePath: expectedBasePath
      })
    })

    it('preserves existing runtimeConfig.cms fields, initializes missing containers, and does not mutate caller options', async () => {
      const options = { basePath: '/v1/cms/' }
      const snapshot = { ...options }
      const plugin = cmsUiNitroVitePlugin(options)

      const mockNitro = {
        options: {
          runtimeConfig: {
            cms: { customFlag: true }
          }
        } as unknown as Nitro['options']
      }

      await plugin.nitro.setup(mockNitro as Nitro)

      expect(options).toEqual(snapshot)
      expect(mockNitro.options.runtimeConfig.cms).toEqual({
        customFlag: true,
        basePath: '/v1/cms'
      })
      expect(mockNitro.options.handlers).toHaveLength(1)
    })
  })
})
