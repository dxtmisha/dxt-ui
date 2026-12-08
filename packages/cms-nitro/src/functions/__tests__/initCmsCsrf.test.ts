import { afterEach, describe, expect, it, vi } from 'vitest'
import { mockEvent, type HTTPEvent } from 'nitro/h3'
import type { NitroApp } from 'nitro/types'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { initCmsCsrf } from '../initCmsCsrf'

describe('initCmsCsrf', () => {
  afterEach(() => {
    ErrorCenter.reset()
    vi.restoreAllMocks()
  })

  it('registers default CSRF hook on request lifecycle when csrf is true', () => {
    const requestCallbacks: Array<(event: HTTPEvent) => void | Promise<void>> = []
    const mockNitro = {
      hooks: {
        hook: vi.fn((name: string, callback: (event: HTTPEvent) => void | Promise<void>) => {
          if (name === 'request') {
            requestCallbacks.push(callback)
          }
        })
      }
    } as unknown as NitroApp

    const result = initCmsCsrf(mockNitro, {
      connectionString: 'postgres://localhost:5432/cms',
      csrf: true
    })

    expect(result).toEqual({
      connectionString: 'postgres://localhost:5432/cms'
    })

    expect(mockNitro.hooks?.hook).toHaveBeenCalledWith('request', expect.any(Function))
    expect(requestCallbacks).toHaveLength(1)

    const sameHostApiEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://api.example.com' }
    })
    expect(() => requestCallbacks[0]?.(sameHostApiEvent)).not.toThrow()

    const evilApiEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })
    expect(() => requestCallbacks[0]?.(evilApiEvent)).toThrow()

    const nonApiEvent = mockEvent('https://api.example.com/submit', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })
    expect(() => requestCallbacks[0]?.(nonApiEvent)).not.toThrow()
  })

  it('forwards custom CmsNitroCsrfOptions object to CmsNitroCsrf.verify', () => {
    const requestCallbacks: Array<(event: HTTPEvent) => void | Promise<void>> = []
    const mockNitro = {
      hooks: {
        hook: vi.fn((name: string, callback: (event: HTTPEvent) => void | Promise<void>) => {
          if (name === 'request') {
            requestCallbacks.push(callback)
          }
        })
      }
    } as unknown as NitroApp

    const authConfig = { cookieName: 'cms_sid' }
    const result = initCmsCsrf(mockNitro, {
      auth: authConfig,
      csrf: {
        allowedOrigins: ['https://admin.example.com'],
        excludePaths: ['/api/webhooks']
      }
    })

    expect(result).toEqual({ auth: authConfig })

    expect(requestCallbacks).toHaveLength(1)

    const allowedOriginEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://admin.example.com' }
    })
    expect(() => requestCallbacks[0]?.(allowedOriginEvent)).not.toThrow()

    const webhookEvent = mockEvent('https://api.example.com/api/webhooks/stripe', {
      method: 'POST',
      headers: { Origin: 'https://external.example.com' }
    })
    expect(() => requestCallbacks[0]?.(webhookEvent)).not.toThrow()

    const blockedEvent = mockEvent('https://api.example.com/api/posts', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })
    expect(() => requestCallbacks[0]?.(blockedEvent)).toThrow()
  })

  it('skips registration when csrf is false or omitted and safely handles missing hooks', () => {
    expect(() => initCmsCsrf({} as NitroApp, { csrf: true })).not.toThrow()

    const mockNitro = { hooks: { hook: vi.fn() } } as unknown as NitroApp

    expect(initCmsCsrf(mockNitro)).toEqual({})
    expect(initCmsCsrf(mockNitro, {})).toEqual({})
    expect(initCmsCsrf(mockNitro, { csrf: false, connectionString: 'postgres://localhost:5432/cms' })).toEqual({
      connectionString: 'postgres://localhost:5432/cms'
    })

    expect(mockNitro.hooks?.hook).not.toHaveBeenCalled()
  })
})
