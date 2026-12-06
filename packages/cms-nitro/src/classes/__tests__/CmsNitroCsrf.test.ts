import { afterEach, describe, expect, it } from 'vitest'
import { isError, mockEvent } from 'nitro/h3'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsNitroCsrf } from '../CmsNitroCsrf'

describe('CmsNitroCsrf', () => {
  afterEach(() => {
    ErrorCenter.reset()
  })

  it('allows safe HTTP methods (GET, HEAD, OPTIONS) without Origin or Referer', () => {
    expect(CmsNitroCsrf.isValid(mockEvent('https://admin.example.com/api/cms/posts', { method: 'GET' }))).toBe(true)
    expect(CmsNitroCsrf.isValid(mockEvent('https://admin.example.com/api/cms/posts', { method: 'HEAD' }))).toBe(true)
    expect(CmsNitroCsrf.isValid(mockEvent('https://admin.example.com/api/cms/posts', { method: 'OPTIONS' }))).toBe(true)
  })

  it('validates state-changing requests against allowedOrigins from Origin or Referer', () => {
    const allowedOrigins = ['https://admin.example.com', 'http://localhost:3000']

    const validOriginEvent = mockEvent('https://api.example.com/api/auth/login', {
      method: 'POST',
      headers: { Origin: 'https://admin.example.com' }
    })
    expect(CmsNitroCsrf.isValid(validOriginEvent, { allowedOrigins })).toBe(true)

    const validRefererEvent = mockEvent('https://api.example.com/api/roles', {
      method: 'DELETE',
      headers: { Referer: 'http://localhost:3000/admin/roles' }
    })
    expect(CmsNitroCsrf.isValid(validRefererEvent, { allowedOrigins })).toBe(true)

    const evilOriginEvent = mockEvent('https://api.example.com/api/auth/logout', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' }
    })
    expect(CmsNitroCsrf.isValid(evilOriginEvent, { allowedOrigins })).toBe(false)

    const nullOriginEvent = mockEvent('https://api.example.com/api/auth/logout', {
      method: 'POST',
      headers: { Origin: 'null' }
    })
    expect(CmsNitroCsrf.isValid(nullOriginEvent, { allowedOrigins })).toBe(false)
  })

  it('falls back to same-host check and enforces Sec-Fetch-Site: cross-site rejection', () => {
    const sameHostRequest = new Request('https://cms.example.com/api/posts', {
      method: 'PATCH',
      headers: {
        'Origin': 'https://cms.example.com',
        'Host': 'cms.example.com',
        'Sec-Fetch-Site': 'same-origin'
      }
    })
    expect(CmsNitroCsrf.isValid(sameHostRequest)).toBe(true)

    const forwardedHostRequest = new Request('http://internal.local/api/posts', {
      method: 'POST',
      headers: {
        'Origin': 'https://cms.example.com',
        'X-Forwarded-Host': 'cms.example.com, proxy.local'
      }
    })
    expect(CmsNitroCsrf.isValid(forwardedHostRequest)).toBe(true)

    const crossSiteRequest = new Request('https://cms.example.com/api/posts', {
      method: 'POST',
      headers: {
        'Origin': 'https://cms.example.com',
        'Host': 'cms.example.com',
        'Sec-Fetch-Site': 'cross-site'
      }
    })
    expect(CmsNitroCsrf.isValid(crossSiteRequest)).toBe(false)
  })

  it('respects includePaths and excludePaths rules', () => {
    const webhookEvent = mockEvent('https://cms.example.com/api/webhooks/stripe', {
      method: 'POST'
    })
    const cmsEvent = mockEvent('https://cms.example.com/api/cms/auth/login', {
      method: 'POST'
    })

    expect(CmsNitroCsrf.isValid(webhookEvent, { excludePaths: ['/api/webhooks'] })).toBe(true)
    expect(CmsNitroCsrf.isValid(webhookEvent, { includePaths: ['/api/cms'] })).toBe(true)
    expect(CmsNitroCsrf.isValid(cmsEvent, { includePaths: ['/api/cms'] })).toBe(false)
    expect(CmsNitroCsrf.isValid(webhookEvent, { excludePaths: [/^\/api\/webhooks\//] })).toBe(true)
  })

  it('throws HTTP 403 HTTPError with CmsApiErrorResponse data on verify failure', () => {
    const evilEvent = mockEvent('https://cms.example.com/api/auth/logout', {
      method: 'POST',
      headers: { Origin: 'https://attacker.example.com' }
    })

    let caughtError: unknown
    try {
      CmsNitroCsrf.verify(evilEvent, {
        allowedOrigins: ['https://cms.example.com'],
        message: 'CSRF blocked'
      })
    } catch (error) {
      caughtError = error
    }

    expect(isError(caughtError)).toBe(true)
    if (isError(caughtError)) {
      expect(caughtError.status).toBe(403)
      expect(caughtError.data).toEqual({
        status: 'error',
        code: 'csrfMismatch',
        message: 'CSRF blocked'
      })
    }
  })
})
