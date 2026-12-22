import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import type { H3 } from 'nitro/h3'

vi.mock('@dxtmisha/cms-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/cms-api')>()

  return {
    ...actual,
    apiCmsAuthLogin: vi.fn(async () => ({ status: 'success', data: { user: { id: 1 }, session: { id: 10 } } })),
    apiCmsAuthLogout: vi.fn(async () => ({ status: 'success', data: { revoked: true } })),
    apiCmsAuthLogoutAll: vi.fn(async () => ({ status: 'success', data: { revokedCount: 2 } })),
    apiCmsAuthMe: vi.fn(async () => ({ status: 'success', data: { user: { id: 1 }, session: { id: 10 } } })),
    apiCmsAuthPasswordResetConfirm: vi.fn(async () => ({ status: 'success', data: { reset: true, revokedSessionsCount: 1 } })),
    apiCmsAuthPasswordResetRequest: vi.fn(async () => ({ status: 'success', data: { accepted: true, channel: 'email', expiresInMs: 1800000 } })),
    apiCmsAuthPasswordResetVerify: vi.fn(async () => ({ status: 'success', data: { valid: true, channel: 'email', expiresAt: '2026-12-23T10:30:00.000Z' } })),
    apiCmsAuthSessionList: vi.fn(async () => ({ status: 'success', data: [] })),
    apiCmsAuthSessionRevoke: vi.fn(async () => ({ status: 'success', data: { revoked: true } })),
    apiCmsCreatedOriginCreate: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsCreatedOriginDelete: vi.fn(async () => ({ status: 'success', data: undefined })),
    apiCmsCreatedOriginGet: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsCreatedOriginList: vi.fn(async () => ({ status: 'success', data: { items: [], total: 0 } })),
    apiCmsCreatedOriginUpdate: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsPermissionCreate: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsPermissionDelete: vi.fn(async () => ({ status: 'success', data: undefined })),
    apiCmsPermissionGet: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsPermissionList: vi.fn(async () => ({ status: 'success', data: { items: [], total: 0 } })),
    apiCmsPermissionUpdate: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsRoleCreate: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsRoleDelete: vi.fn(async () => ({ status: 'success', data: undefined })),
    apiCmsRoleGet: vi.fn(async () => ({ status: 'success', data: { id: 1 } })),
    apiCmsRoleList: vi.fn(async () => ({ status: 'success', data: { items: [], total: 0 } })),
    apiCmsRoleUpdate: vi.fn(async () => ({ status: 'success', data: { id: 1 } }))
  }
})

import { CmsNitroRouter } from '../CmsNitroRouter'

describe('CmsNitroRouter', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('exposes getters, initialization state, and idempotent init() with auth routes', async () => {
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

      const meResponse = await router.request('/cms/auth/me', { method: 'GET' })
      expect(meResponse.status).toBe(200)
      await expect(meResponse.json()).resolves.toEqual({
        status: 'success',
        data: { user: { id: 1 }, session: { id: 10 } }
      })

      const loginResponse = await router.request('/cms/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ identifier: 'admin', password: 'secret' })
      })
      expect(loginResponse.status).toBe(200)

      const resetRequestResponse = await router.request('/cms/auth/password-reset/request', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ channel: 'email', identifier: 'admin@example.com' })
      })
      expect(resetRequestResponse.status).toBe(200)

      const resetVerifyResponse = await router.request('/cms/auth/password-reset/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ channel: 'email', token: 'token' })
      })
      expect(resetVerifyResponse.status).toBe(200)

      const resetConfirmResponse = await router.request('/cms/auth/password-reset/confirm', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ channel: 'email', token: 'token', password: 'NewPassword!1' })
      })
      expect(resetConfirmResponse.status).toBe(200)

      const logoutResponse = await router.request('/cms/auth/logout', { method: 'POST' })
      expect(logoutResponse.status).toBe(200)

      const logoutAllResponse = await router.request('/cms/auth/logout-all', { method: 'POST' })
      expect(logoutAllResponse.status).toBe(200)

      const sessionsResponse = await router.request('/cms/auth/sessions', { method: 'GET' })
      expect(sessionsResponse.status).toBe(200)

      const revokePostResponse = await router.request('/cms/auth/sessions/revoke', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId: 10 })
      })
      expect(revokePostResponse.status).toBe(200)

      const revokeDeleteResponse = await router.request('/cms/auth/sessions/10', { method: 'DELETE' })
      expect(revokeDeleteResponse.status).toBe(200)

      const subAppResponse = await instance.getApp().request('/auth/me', { method: 'GET' })
      expect(subAppResponse.status).toBe(200)

      for (const resource of ['created-origins', 'permissions', 'roles']) {
        expect((await router.request(`/cms/${resource}`, { method: 'GET' })).status).toBe(200)
        expect((await router.request(`/cms/${resource}/1`, { method: 'GET' })).status).toBe(200)
        expect((await router.request(`/cms/${resource}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ code: 'test', name: 'Test' })
        })).status).toBe(200)
        expect((await router.request(`/cms/${resource}/1`, {
          method: 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ name: 'Updated' })
        })).status).toBe(200)
        expect((await router.request(`/cms/${resource}/1`, {
          method: 'PATCH',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ name: 'Patched' })
        })).status).toBe(200)
        expect((await router.request(`/cms/${resource}/1`, { method: 'DELETE' })).status).toBe(200)
      }
    })
  })

  describe('Boundary values, isolation, and route matching', () => {
    it('handles nullish defaults and rejects unmatched methods or removed /test route with 404', async () => {
      const defaultRouter = new CmsNitroRouter({ basePath: null }).init()

      const okResponse = await defaultRouter.request('/api/cms/auth/me', { method: 'GET' })
      expect(okResponse.status).toBe(200)

      const postMeResponse = await defaultRouter.request('/api/cms/auth/me', { method: 'POST' })
      expect(postMeResponse.status).toBe(404)

      const removedTestResponse = await defaultRouter.request('/api/cms/test', { method: 'GET' })
      expect(removedTestResponse.status).toBe(404)

      const missingResponse = await defaultRouter.request('/api/cms/missing', { method: 'GET' })
      expect(missingResponse.status).toBe(404)
    })

    it('keeps independent routes across multiple instances and preserves caller options', async () => {
      const options = { basePath: '/v1/cms/' }
      const snapshot = { ...options }

      const first = new CmsNitroRouter(options).init()
      const second = new CmsNitroRouter({ basePath: '/' }).init()

      expect(options).toEqual(snapshot)

      const firstResponse = await first.request('/v1/cms/auth/me', { method: 'GET' })
      const secondResponse = await second.request('/auth/me', { method: 'GET' })
      const crossMiss = await first.request('/auth/me', { method: 'GET' })

      expect(firstResponse.status).toBe(200)
      expect(secondResponse.status).toBe(200)
      expect(crossMiss.status).toBe(404)
    })
  })
})
