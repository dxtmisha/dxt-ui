import { afterEach, describe, expect, it, vi } from 'vitest'
import { isError, mockEvent, type HTTPEvent } from 'nitro/h3'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { createCmsCsrfMiddleware } from '../createCmsCsrfMiddleware'
import { initPluginCmsCsrf } from '../initPluginCmsCsrf'

describe('Nitro CSRF middleware & plugin', () => {
  afterEach(() => {
    ErrorCenter.reset()
    vi.restoreAllMocks()
  })

  it('createCmsCsrfMiddleware allows trusted POST and rejects cross-site POST with HTTP 403', async () => {
    const middleware = createCmsCsrfMiddleware({
      allowedOrigins: ['https://admin.example.com']
    })

    const next = vi.fn(() => 'ok')

    const validEvent = mockEvent('https://api.example.com/api/auth/login', {
      method: 'POST',
      headers: { Origin: 'https://admin.example.com' }
    })
    expect(() => middleware(validEvent, next)).not.toThrow()

    const invalidEvent = mockEvent('https://api.example.com/api/auth/login', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })

    let caughtError: unknown
    try {
      await middleware(invalidEvent, next)
    } catch (error) {
      caughtError = error
    }

    expect(isError(caughtError)).toBe(true)
    if (isError(caughtError)) {
      expect(caughtError.status).toBe(403)
    }
  })

  it('initPluginCmsCsrf hooks into nitro request lifecycle and validates events', () => {
    const requestCallbacks: Array<(event: HTTPEvent) => void | Promise<void>> = []
    const mockNitro = {
      hooks: {
        hook: vi.fn((name: string, callback: (event: HTTPEvent) => void | Promise<void>) => {
          if (name === 'request') {
            requestCallbacks.push(callback)
          }
        })
      }
    }

    initPluginCmsCsrf(mockNitro as never, {
      allowedOrigins: ['https://admin.example.com']
    })

    expect(mockNitro.hooks.hook).toHaveBeenCalledWith('request', expect.any(Function))
    expect(requestCallbacks).toHaveLength(1)

    const goodEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://admin.example.com' }
    })
    expect(() => requestCallbacks[0]?.(goodEvent)).not.toThrow()

    const badEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })
    expect(() => requestCallbacks[0]?.(badEvent)).toThrow()
  })

  it('initPluginCmsCsrf safely ignores nitro instances without hooks and supports default options', () => {
    expect(() => initPluginCmsCsrf({})).not.toThrow()

    const requestCallbacks: Array<(event: HTTPEvent) => void | Promise<void>> = []
    const mockNitro = {
      hooks: {
        hook: vi.fn((name: string, callback: (event: HTTPEvent) => void | Promise<void>) => {
          if (name === 'request') {
            requestCallbacks.push(callback)
          }
        })
      }
    }

    initPluginCmsCsrf(mockNitro as never)

    const sameHostEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://api.example.com' }
    })
    expect(() => requestCallbacks[0]?.(sameHostEvent)).not.toThrow()
  })
})
