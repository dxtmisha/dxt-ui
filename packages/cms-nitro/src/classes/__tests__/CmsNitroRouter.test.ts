import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { H3 } from 'nitro/h3'

import { CmsNitroRouter } from '../CmsNitroRouter'

describe('CmsNitroRouter', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('exposes getters, initialization state, and idempotent init()', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-07T19:00:00.000Z'))

      const instance = new CmsNitroRouter({ basePath: 'cms/' })

      expect(instance.isInitialized()).toBe(false)
      expect(instance.getBasePath()).toBe('/cms')
      expect(instance.getDisplayBasePath()).toBe('/cms')
      expectTypeOf(instance.getApp()).toEqualTypeOf<H3>()
      expectTypeOf(instance.getRouter()).toEqualTypeOf<H3>()

      const router = instance.init()
      expect(instance.isInitialized()).toBe(true)
      expect(instance.getRouter()).toBe(router)
      expect(instance.init()).toBe(router)
      expectTypeOf(router).toEqualTypeOf<H3>()

      const response = await router.request('/cms/test', { method: 'GET' })
      expect(response.status).toBe(200)
      await expect(response.json()).resolves.toEqual({
        status: 'success',
        data: {
          message: 'CMS Nitro plugin API works!',
          basePath: '/cms',
          timestamp: '2026-12-07T19:00:00.000Z'
        }
      })

      const subAppResponse = await instance.getApp().request('/test', { method: 'GET' })
      expect(subAppResponse.status).toBe(200)
    })
  })

  describe('Boundary values, isolation, and route matching', () => {
    it('handles nullish defaults and rejects unmatched methods or routes with 404', async () => {
      const defaultRouter = new CmsNitroRouter({ basePath: null }).init()

      const okResponse = await defaultRouter.request('/api/cms/test', { method: 'GET' })
      expect(okResponse.status).toBe(200)

      const postResponse = await defaultRouter.request('/api/cms/test', { method: 'POST' })
      expect(postResponse.status).toBe(404)

      const missingResponse = await defaultRouter.request('/api/cms/missing', { method: 'GET' })
      expect(missingResponse.status).toBe(404)
    })

    it('keeps independent routes across multiple instances and preserves caller options', async () => {
      const options = { basePath: '/v1/cms/' }
      const snapshot = { ...options }

      const first = new CmsNitroRouter(options).init()
      const second = new CmsNitroRouter({ basePath: '/' }).init()

      expect(options).toEqual(snapshot)

      const firstResponse = await first.request('/v1/cms/test', { method: 'GET' })
      const secondResponse = await second.request('/test', { method: 'GET' })
      const crossMiss = await first.request('/test', { method: 'GET' })

      expect(firstResponse.status).toBe(200)
      expect(secondResponse.status).toBe(200)
      expect(crossMiss.status).toBe(404)
    })
  })
})
