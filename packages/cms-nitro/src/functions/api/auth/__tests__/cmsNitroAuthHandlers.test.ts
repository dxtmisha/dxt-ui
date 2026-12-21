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

  it('createCmsAuthLoginHandler forwards credentials and request metadata to apiCmsAuthLogin', async () => {
    mockApiCmsAuthLogin.mockResolvedValue({
      status: 'success',
      data: { user: { id: 1 }, session: { id: 10 } }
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
    expect(mockApiCmsAuthLogin).toHaveBeenCalledWith(
      {
        identifier: 'admin@example.com',
        password: 'password123',
        ipAddress: '203.0.113.10',
        userAgent: 'VitestBrowser/1.0',
        metadata: { source: 'web' }
      },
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
        ipAddress: null,
        userAgent: null
      },
      undefined
    )
  })

  it('createCmsAuthLogoutHandler supports empty body and forwards databaseInstance', async () => {
    mockApiCmsAuthLogout.mockResolvedValue({
      status: 'success',
      data: { revoked: true }
    })

    const handler = createCmsAuthLogoutHandler({ authConfig, databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/auth/logout', {
      method: 'POST',
      headers: {
        cookie: 'cms_session=active-token'
      }
    }))

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      status: 'success',
      data: { revoked: true }
    })
    expect(mockApiCmsAuthLogout).toHaveBeenCalledWith({}, databaseInstance)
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
      undefined
    )
  })

  it('createCmsAuthMeHandler forwards skipTouch query parameter', async () => {
    mockApiCmsAuthMe.mockImplementation(async (options: { skipTouch?: boolean }) => ({
      status: 'success',
      data: { skipTouch: Boolean(options.skipTouch) }
    }))

    const handler = createCmsAuthMeHandler({ authConfig })
    const [responseA, responseB] = await Promise.all([
      handler.fetch(new Request('https://example.com/api/cms/auth/me?skipTouch=true')),
      handler.fetch(new Request('https://example.com/api/cms/auth/me'))
    ])

    await expect(responseA.json()).resolves.toEqual({ status: 'success', data: { skipTouch: true } })
    await expect(responseB.json()).resolves.toEqual({ status: 'success', data: { skipTouch: false } })
    expect(mockApiCmsAuthMe).toHaveBeenNthCalledWith(1, { skipTouch: true }, undefined)
    expect(mockApiCmsAuthMe).toHaveBeenNthCalledWith(2, {}, undefined)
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
    expect(mockApiCmsAuthSessionList).toHaveBeenCalledWith({ skipTouch: true }, databaseInstance)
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
      databaseInstance
    )

    const app = new H3()
    app.delete('/auth/sessions/:sessionId', handler)
    const deleteResponse = await app.request('/auth/sessions/99', { method: 'DELETE' })

    expect(deleteResponse.status).toBe(200)
    expect(mockApiCmsAuthSessionRevoke).toHaveBeenNthCalledWith(
      2,
      { sessionId: 99 },
      databaseInstance
    )
  })
})
