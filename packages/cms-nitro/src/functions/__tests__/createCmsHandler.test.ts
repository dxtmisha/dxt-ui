import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { EventHandlerRequest, EventHandlerWithFetch } from 'nitro/h3'

let mockRuntimeConfig: Record<string, unknown> = {}

vi.mock('nitro/runtime-config', () => ({
  useRuntimeConfig: () => mockRuntimeConfig
}))

vi.mock('@dxtmisha/cms-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/cms-api')>()

  return {
    ...actual,
    apiCmsAuthMe: vi.fn(async () => ({
      status: 'success',
      data: { user: { id: 1 }, session: { id: 10 } }
    }))
  }
})

import { CmsNitroRouter } from '../../classes/CmsNitroRouter'
import { createCmsHandler } from '../createCmsHandler'

describe('createCmsHandler', () => {
  afterEach(() => {
    mockRuntimeConfig = {}
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('creates isolated handlers that resolve runtimeConfig.cms.basePath lazily and cache router', async () => {
      mockRuntimeConfig = {
        cms: { basePath: '/api/cms' }
      }

      const initSpy = vi.spyOn(CmsNitroRouter.prototype, 'init')
      const handler = createCmsHandler()
      expectTypeOf(handler).toEqualTypeOf<EventHandlerWithFetch<EventHandlerRequest, unknown>>()
      expect(initSpy).not.toHaveBeenCalled()

      const firstResponse = await handler.fetch('https://example.com/api/cms/auth/me')
      expect(firstResponse.status).toBe(200)
      await expect(firstResponse.json()).resolves.toMatchObject({
        status: 'success',
        data: { user: { id: 1 }, session: { id: 10 } }
      })
      expect(initSpy).toHaveBeenCalledTimes(1)

      const secondResponse = await handler.fetch('https://example.com/api/cms/auth/me')
      expect(secondResponse.status).toBe(200)
      expect(initSpy).toHaveBeenCalledTimes(1)

      const notFound = await handler.fetch('https://example.com/api/cms/missing')
      expect(notFound.status).toBe(404)
      expect(initSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('Reconfiguration, boundary values, and instance isolation', () => {
    it('rebuilds router when runtimeConfig.cms.basePath changes and falls back to /api/cms', async () => {
      const handler = createCmsHandler()

      mockRuntimeConfig = {
        cms: { basePath: '/custom/cms' }
      }

      const customResponse = await handler.fetch('https://example.com/custom/cms/auth/me')
      expect(customResponse.status).toBe(200)

      mockRuntimeConfig = {}
      const defaultResponse = await handler.fetch('https://example.com/api/cms/auth/me')
      expect(defaultResponse.status).toBe(200)
    })

    it('handles root slash, nullish basePath, and method mismatch (404)', async () => {
      const handler = createCmsHandler()

      mockRuntimeConfig = {
        cms: { basePath: '/' }
      }
      const rootResponse = await handler.fetch('https://example.com/auth/me')
      expect(rootResponse.status).toBe(200)

      const postResponse = await handler.fetch(new Request('https://example.com/auth/me', { method: 'POST' }))
      expect(postResponse.status).toBe(404)

      mockRuntimeConfig = {
        cms: { basePath: null }
      }
      const nullResponse = await handler.fetch('https://example.com/api/cms/auth/me')
      expect(nullResponse.status).toBe(200)
    })

    it('keeps cached state isolated across separate handler instances', async () => {
      const firstHandler = createCmsHandler()
      const secondHandler = createCmsHandler()

      mockRuntimeConfig = { cms: { basePath: '/first' } }
      const firstResponse = await firstHandler.fetch('https://example.com/first/auth/me')
      expect(firstResponse.status).toBe(200)

      mockRuntimeConfig = { cms: { basePath: '/second' } }
      const secondResponse = await secondHandler.fetch('https://example.com/second/auth/me')
      expect(secondResponse.status).toBe(200)

      const firstAfterChange = await firstHandler.fetch('https://example.com/second/auth/me')
      expect(firstAfterChange.status).toBe(200)
    })
  })
})
