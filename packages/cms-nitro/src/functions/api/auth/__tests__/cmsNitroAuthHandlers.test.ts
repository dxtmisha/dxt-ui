import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { H3, mockEvent } from 'nitro/h3'
import { CookieStorage } from '@dxtmisha/functional-basic'
import type { CmsAuthConfig, CmsDbInstance } from '@dxtmisha/cms-api'

const {
  mockApiCmsAuthLogin,
  mockApiCmsAuthLogout,
  mockApiCmsAuthLogoutAll,
  mockApiCmsAuthMe,
  mockApiCmsAuthSessionList,
  mockApiCmsAuthSessionRevoke
} = vi.hoisted(() => ({
  mockApiCmsAuthLogin: vi.fn(),
  mockApiCmsAuthLogout: vi.fn(),
  mockApiCmsAuthLogoutAll: vi.fn(),
  mockApiCmsAuthMe: vi.fn(),
  mockApiCmsAuthSessionList: vi.fn(),
  mockApiCmsAuthSessionRevoke: vi.fn()
}))

vi.mock('@dxtmisha/cms-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/cms-api')>()

  return {
    ...actual,
    apiCmsAuthLogin: mockApiCmsAuthLogin,
    apiCmsAuthLogout: mockApiCmsAuthLogout,
    apiCmsAuthLogoutAll: mockApiCmsAuthLogoutAll,
    apiCmsAuthMe: mockApiCmsAuthMe,
    apiCmsAuthSessionList: mockApiCmsAuthSessionList,
    apiCmsAuthSessionRevoke: mockApiCmsAuthSessionRevoke
  }
})

import { createCmsAuthLoginHandler } from '../createCmsAuthLoginHandler'
import { createCmsAuthLogoutAllHandler } from '../createCmsAuthLogoutAllHandler'
import { createCmsAuthLogoutHandler } from '../createCmsAuthLogoutHandler'
import { createCmsAuthMeHandler } from '../createCmsAuthMeHandler'
import { createCmsAuthSessionListHandler } from '../createCmsAuthSessionListHandler'
import { createCmsAuthSessionRevokeHandler } from '../createCmsAuthSessionRevokeHandler'

describe('CMS Nitro Auth Handlers', () => {
  const authConfig: CmsAuthConfig = { cookieName: 'cms_session' }
  const databaseInstance = {} as CmsDbInstance

  beforeEach(() => {
    vi.clearAllMocks()
    CookieStorage.reset()
  })

  afterEach(() => {
    CookieStorage.reset()
    vi.restoreAllMocks()
  })

  it('createCmsAuthLoginHandler forwards credentials, request metadata, and writes Set-Cookie via CookieStorage', async () => {
    mockApiCmsAuthLogin.mockImplementation(async () => {
      CookieStorage.set('cms_session', 'opaque-token-123', {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/'
      })

      return {
        status: 'success',
        data: { user: { id: 1 }, session: { id: 10 } }
      }
    })

    const handler = createCmsAuthLoginHandler({ authConfig, databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/auth/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'user-agent': 'VitestBrowser/1.0',
        'x-forwarded-for': '203.0.113.10'
      },
      body: JSON.stringify({
        identifier: 'admin@example.com',
        password: 'password123',
        metadata: { source: 'web' }
      })
    }))

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      status: 'success',
      data: { user: { id: 1 }, session: { id: 10 } }
    })
    expect(response.headers.get('set-cookie')).toContain('cms_session=opaque-token-123')
    expect(mockApiCmsAuthLogin).toHaveBeenCalledWith(
      {
        identifier: 'admin@example.com',
        password: 'password123',
        ipAddress: '203.0.113.10',
        userAgent: 'VitestBrowser/1.0',
        metadata: { source: 'web' }
      },
      authConfig,
      databaseInstance
    )
  })

  it('createCmsAuthLoginHandler safely handles missing or invalid body', async () => {
    mockApiCmsAuthLogin.mockResolvedValue({
      status: 'error',
      code: 'AUTH_INVALID_CREDENTIALS',
      message: 'Invalid credentials'
    })

    const handler = createCmsAuthLoginHandler()
    const response = await handler.fetch(new Request('https://example.com/api/cms/auth/login', {
      method: 'POST'
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsAuthLogin).toHaveBeenCalledWith(
      {
        identifier: '',
        password: '',
        ipAddress: null,
        userAgent: null
      },
      undefined,
      undefined
    )
  })

  it('createCmsAuthLogoutHandler reads request cookie, clears Set-Cookie, and supports empty body', async () => {
    let observedCookie: unknown

    mockApiCmsAuthLogout.mockImplementation(async () => {
      observedCookie = CookieStorage.get('cms_session')
      CookieStorage.remove('cms_session', { path: '/' })

      return {
        status: 'success',
        data: { revoked: true }
      }
    })

    const handler = createCmsAuthLogoutHandler({ authConfig, databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/auth/logout', {
      method: 'POST',
      headers: {
        cookie: 'cms_session=active-token'
      }
    }))

    expect(response.status).toBe(200)
    expect(observedCookie).toBe('active-token')
    expect(response.headers.get('set-cookie')).toContain('cms_session=')
    expect(mockApiCmsAuthLogout).toHaveBeenCalledWith({}, authConfig, databaseInstance)
  })

  it('createCmsAuthLogoutAllHandler forwards keepCurrent and resolve options', async () => {
    mockApiCmsAuthLogoutAll.mockResolvedValue({
      status: 'success',
      data: { revokedCount: 3 }
    })

    const handler = createCmsAuthLogoutAllHandler({ authConfig })
    const response = await handler.fetch(new Request('https://example.com/api/cms/auth/logout-all', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ keepCurrent: true, skipTouch: true })
    }))

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      status: 'success',
      data: { revokedCount: 3 }
    })
    expect(mockApiCmsAuthLogoutAll).toHaveBeenCalledWith(
      { keepCurrent: true, skipTouch: true },
      authConfig,
      undefined
    )
  })

  it('createCmsAuthMeHandler forwards skipTouch query parameter and isolates concurrent requests', async () => {
    mockApiCmsAuthMe.mockImplementation(async () => {
      const token = CookieStorage.get<string>('cms_session')
      await new Promise(resolve => setTimeout(resolve, token === 'token-a' ? 20 : 5))
      CookieStorage.set('cms_session', `refreshed-${token}`, { path: '/' })

      return {
        status: 'success',
        data: { token }
      }
    })

    const handler = createCmsAuthMeHandler({ authConfig })
    const [responseA, responseB] = await Promise.all([
      handler.fetch(new Request('https://example.com/api/cms/auth/me?skipTouch=true', {
        headers: { cookie: 'cms_session=token-a' }
      })),
      handler.fetch(new Request('https://example.com/api/cms/auth/me', {
        headers: { cookie: 'cms_session=token-b' }
      }))
    ])

    await expect(responseA.json()).resolves.toEqual({ status: 'success', data: { token: 'token-a' } })
    await expect(responseB.json()).resolves.toEqual({ status: 'success', data: { token: 'token-b' } })
    expect(responseA.headers.get('set-cookie')).toContain('cms_session=refreshed-token-a')
    expect(responseB.headers.get('set-cookie')).toContain('cms_session=refreshed-token-b')
    expect(mockApiCmsAuthMe).toHaveBeenNthCalledWith(1, { skipTouch: true }, authConfig, undefined)
    expect(mockApiCmsAuthMe).toHaveBeenNthCalledWith(2, {}, authConfig, undefined)
  })

  it('createCmsAuthSessionListHandler forwards skipTouch query parameter', async () => {
    mockApiCmsAuthSessionList.mockResolvedValue({
      status: 'success',
      data: [{ id: 10, isCurrent: true }]
    })

    const handler = createCmsAuthSessionListHandler({ authConfig, databaseInstance })
    const event = mockEvent('https://example.com/api/cms/auth/sessions?skipTouch=true')
    const payload = await handler(event)

    expect(payload).toEqual({
      status: 'success',
      data: [{ id: 10, isCurrent: true }]
    })
    expect(mockApiCmsAuthSessionList).toHaveBeenCalledWith({ skipTouch: true }, authConfig, databaseInstance)
  })

  it('createCmsAuthSessionRevokeHandler supports both body sessionId and route param sessionId', async () => {
    mockApiCmsAuthSessionRevoke.mockResolvedValue({
      status: 'success',
      data: { revoked: true }
    })

    const handler = createCmsAuthSessionRevokeHandler({ authConfig, databaseInstance })
    const postResponse = await handler.fetch(new Request('https://example.com/api/cms/auth/sessions/revoke', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ sessionId: 42, skipTouch: true })
    }))

    expect(postResponse.status).toBe(200)
    expect(mockApiCmsAuthSessionRevoke).toHaveBeenNthCalledWith(
      1,
      { sessionId: 42, skipTouch: true },
      authConfig,
      databaseInstance
    )

    const app = new H3()
    app.delete('/auth/sessions/:sessionId', handler)
    const deleteResponse = await app.request('/auth/sessions/99', { method: 'DELETE' })

    expect(deleteResponse.status).toBe(200)
    expect(mockApiCmsAuthSessionRevoke).toHaveBeenNthCalledWith(
      2,
      { sessionId: 99 },
      authConfig,
      databaseInstance
    )
  })
})
