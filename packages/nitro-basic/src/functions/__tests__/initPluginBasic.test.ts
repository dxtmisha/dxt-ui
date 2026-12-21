import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { NitroApp } from 'nitro/types'

vi.mock('../initPluginApiCache', () => ({
  initPluginApiCache: vi.fn()
}))

vi.mock('../uiBootstrapServer', () => ({
  uiBootstrapServer: vi.fn()
}))

import { appContext } from '../initContext'
import { initPluginApiCache } from '../initPluginApiCache'
import { initPluginBasic } from '../initPluginBasic'
import { uiBootstrapServer } from '../uiBootstrapServer'

describe('initPluginBasic', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Standard functional requirements (Happy path)', () => {
    it('should call initPluginApiCache with undefined options when config is omitted', () => {
      const mockNitroApp = {} as NitroApp

      initPluginBasic(mockNitroApp)

      expect(initPluginApiCache).toHaveBeenCalledTimes(1)
      expect(initPluginApiCache).toHaveBeenCalledWith(undefined, undefined)
      expect(uiBootstrapServer).toHaveBeenCalledTimes(1)
    })

    it('should forward cacheStorageKey and cacheStepAgeClearOld from config.api', () => {
      const mockNitroApp = {} as NitroApp

      initPluginBasic(mockNitroApp, {
        api: {
          cacheStorageKey: 'MyCustomCache',
          cacheStepAgeClearOld: 3600
        }
      })

      expect(initPluginApiCache).toHaveBeenCalledTimes(1)
      expect(initPluginApiCache).toHaveBeenCalledWith('MyCustomCache', 3600)
      expect(uiBootstrapServer).toHaveBeenCalledTimes(1)
    })

    it('should register H3 middleware wrapping requests in an isolated appContext', async () => {
      const middlewareList: Array<
        (event: { req: { headers: Headers }, res: { headers: Headers } }, next: () => Promise<string>) => Promise<string>
      > = []

      const mockNitroApp = {
        h3: {
          '~middleware': middlewareList,
          '~composed': {},
          '~dispatch': () => undefined
        }
      } as unknown as NitroApp

      initPluginBasic(mockNitroApp)

      expect(middlewareList).toHaveLength(1)
      expect(mockNitroApp.h3?.['~composed']).toBeUndefined()
      expect(mockNitroApp.h3?.['~dispatch']).toBeUndefined()

      const registeredMiddleware = middlewareList[0]
      const requestHeaders = new Headers({ cookie: 'session=abc123' })
      const responseHeaders = new Headers()

      let capturedContext: { cookie?: string, storage?: { storage: Record<string, unknown> }, headers?: Headers } | undefined

      const result = await registeredMiddleware(
        {
          req: { headers: requestHeaders },
          res: { headers: responseHeaders }
        },
        async () => {
          capturedContext = appContext.tryUse()
          return 'ok'
        }
      )

      expect(result).toBe('ok')
      expect(capturedContext).toBeDefined()
      expect(capturedContext?.cookie).toBe('session=abc123')
      expect(capturedContext?.storage).toEqual({ storage: {} })
      expect(capturedContext?.headers).toBe(responseHeaders)
    })

    it('should default cookie to empty string when request has no Cookie header', async () => {
      const middlewareList: Array<
        (event: { req: { headers: Headers }, res: { headers: Headers } }, next: () => Promise<void>) => Promise<void>
      > = []

      const mockNitroApp = {
        h3: {
          '~middleware': middlewareList
        }
      } as unknown as NitroApp

      initPluginBasic(mockNitroApp)

      const registeredMiddleware = middlewareList[0]
      let capturedCookie: string | undefined

      await registeredMiddleware(
        {
          req: { headers: new Headers() },
          res: { headers: new Headers() }
        },
        async () => {
          capturedCookie = appContext.tryUse()?.cookie
        }
      )

      expect(capturedCookie).toBe('')
    })
  })

  describe('Boundary and optional parameter configurations', () => {
    it('should handle empty config object {} and empty api object { api: {} }', () => {
      const mockNitroApp = {} as NitroApp

      initPluginBasic(mockNitroApp, {})
      expect(initPluginApiCache).toHaveBeenLastCalledWith(undefined, undefined)

      initPluginBasic(mockNitroApp, { api: {} })
      expect(initPluginApiCache).toHaveBeenLastCalledWith(undefined, undefined)
    })

    it('should allow calling without arguments', () => {
      initPluginBasic()
      expect(initPluginApiCache).toHaveBeenCalledWith(undefined, undefined)
      expect(uiBootstrapServer).toHaveBeenCalledTimes(1)
    })

    it('should preserve 0 for cacheStepAgeClearOld and empty string for cacheStorageKey', () => {
      initPluginBasic(undefined, {
        api: {
          cacheStorageKey: '',
          cacheStepAgeClearOld: 0
        }
      })

      expect(initPluginApiCache).toHaveBeenCalledWith('', 0)
    })
  })
})
