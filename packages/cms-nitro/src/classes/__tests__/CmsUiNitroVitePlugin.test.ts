import { describe, expect, expectTypeOf, it } from 'vitest'
import type { Nitro } from 'nitro/types'

import { CmsUiNitroVitePlugin } from '../CmsUiNitroVitePlugin'
import {
  CMS_NITRO_HANDLER_ID,
  CMS_NITRO_PLUGIN_ID,
  CMS_NITRO_VITE_PLUGIN_NAME,
  type CmsNitroVitePlugin
} from '../../types/cmsNitroTypes'

describe('CmsUiNitroVitePlugin', () => {
  describe('Standard functional requirements', () => {
    it('exposes normalized basePath and displayBasePath getters', () => {
      const defaultPlugin = new CmsUiNitroVitePlugin()
      expect(defaultPlugin.getBasePath()).toBe('/api/cms')
      expect(defaultPlugin.getDisplayBasePath()).toBe('/api/cms')

      const rootPlugin = new CmsUiNitroVitePlugin({ basePath: '/' })
      expect(rootPlugin.getBasePath()).toBe('')
      expect(rootPlugin.getDisplayBasePath()).toBe('/')

      const customPlugin = new CmsUiNitroVitePlugin({ basePath: 'v2/cms/' })
      expect(customPlugin.getBasePath()).toBe('/v2/cms')
      expect(customPlugin.getDisplayBasePath()).toBe('/v2/cms')
    })

    it('builds plugin descriptor via init() and configures runtimeConfig, handlers, and plugins via setup()', async () => {
      const instance = new CmsUiNitroVitePlugin({
        basePath: '/cms/',
        csrf: true,
        connectionString: 'postgres://localhost:5432/cms'
      })
      const descriptor = instance.init()

      expect(descriptor.name).toBe(CMS_NITRO_VITE_PLUGIN_NAME)
      expectTypeOf(descriptor).toEqualTypeOf<CmsNitroVitePlugin>()

      const mockNitro = {
        options: {
          runtimeConfig: {
            cms: { existingOption: 'kept' }
          }
        } as unknown as Nitro['options']
      }

      await descriptor.nitro.setup(mockNitro as Nitro)

      expect(mockNitro.options.runtimeConfig.cms).toEqual({
        existingOption: 'kept',
        basePath: '/cms',
        csrf: true,
        connectionString: 'postgres://localhost:5432/cms'
      })
      expect(mockNitro.options.handlers).toEqual([
        {
          route: '/cms/**',
          handler: CMS_NITRO_HANDLER_ID
        }
      ])
      expect(mockNitro.options.plugins).toEqual([CMS_NITRO_PLUGIN_ID])
    })
  })

  describe('Idempotency, opt-out plugin flag, edge cases, and instance isolation', () => {
    it('avoids registering duplicate handlers or plugins when setup() is invoked repeatedly', () => {
      const instance = new CmsUiNitroVitePlugin({ basePath: '/cms' })
      const mockNitro = {
        options: {
          handlers: [{ route: '/api/other', handler: './other' }],
          plugins: ['./existing-plugin']
        } as unknown as Nitro['options']
      }

      expect(instance.setup(mockNitro as Nitro)).toBe(instance)
      expect(instance.setup(mockNitro as Nitro)).toBe(instance)

      expect(mockNitro.options.handlers).toEqual([
        { route: '/api/other', handler: './other' },
        { route: '/cms/**', handler: CMS_NITRO_HANDLER_ID }
      ])
      expect(mockNitro.options.plugins).toEqual([
        './existing-plugin',
        CMS_NITRO_PLUGIN_ID
      ])
    })

    it('skips Nitro runtime plugin registration when options.plugin is false', () => {
      const instance = new CmsUiNitroVitePlugin({ plugin: false })
      const mockNitro = {
        options: {} as Nitro['options']
      }

      instance.setup(mockNitro as Nitro)

      expect(mockNitro.options.handlers).toEqual([
        { route: '/api/cms/**', handler: CMS_NITRO_HANDLER_ID }
      ])
      expect(mockNitro.options.plugins).toBeUndefined()
    })

    it('safely replaces non-object runtimeConfig.cms values and preserves caller options', () => {
      const options = { basePath: '/safe/' }
      const snapshot = { ...options }
      const instance = new CmsUiNitroVitePlugin(options)

      const mockNitro = {
        options: {
          runtimeConfig: {
            cms: ['unexpected-array']
          }
        } as unknown as Nitro['options']
      }

      instance.setup(mockNitro as Nitro)

      expect(options).toEqual(snapshot)
      expect(mockNitro.options.runtimeConfig.cms).toEqual({ basePath: '/safe' })
    })

    it('keeps independent state across multiple instances', () => {
      const first = new CmsUiNitroVitePlugin({ basePath: '/first' })
      const second = new CmsUiNitroVitePlugin({ basePath: '/second' })

      const nitroFirst = { options: {} as Nitro['options'] }
      const nitroSecond = { options: {} as Nitro['options'] }

      expect(first.setup(nitroFirst as Nitro)).toBe(first)
      expect(second.setup(nitroSecond as Nitro)).toBe(second)

      expect(nitroFirst.options.runtimeConfig.cms).toEqual({ basePath: '/first' })
      expect(nitroFirst.options.handlers).toEqual([
        { route: '/first/**', handler: CMS_NITRO_HANDLER_ID }
      ])
      expect(nitroFirst.options.plugins).toEqual([CMS_NITRO_PLUGIN_ID])
      expect(nitroSecond.options.runtimeConfig.cms).toEqual({ basePath: '/second' })
      expect(nitroSecond.options.handlers).toEqual([
        { route: '/second/**', handler: CMS_NITRO_HANDLER_ID }
      ])
      expect(nitroSecond.options.plugins).toEqual([CMS_NITRO_PLUGIN_ID])
    })
  })
})
