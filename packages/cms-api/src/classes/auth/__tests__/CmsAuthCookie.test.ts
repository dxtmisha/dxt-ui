import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  type CookieOptions,
  CookieStorage,
  ErrorCenter
} from '@dxtmisha/functional-basic'

import { CMS_AUTH_DEFAULT_COOKIE_NAME, CmsAuthCookie } from '../CmsAuthCookie'

describe('CmsAuthCookie', () => {
  let incomingCookieHeader: string
  let writtenCookies: Array<{
    key: string
    value: string
    cookie: string
    options?: CookieOptions
  }>

  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    CookieStorage.reset()
    incomingCookieHeader = ''
    writtenCookies = []

    CookieStorage.init(
      undefined,
      () => incomingCookieHeader,
      (key, value, cookie, options) => {
        writtenCookies.push({ key, value, cookie, options })
      }
    )
  })

  afterEach(() => {
    CookieStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes expected method return types and defaults', () => {
      const cookie = new CmsAuthCookie()

      expectTypeOf(cookie.getName()).toEqualTypeOf<string>()
      expectTypeOf(cookie.getOptions()).toEqualTypeOf<CookieOptions>()
      expectTypeOf(cookie.getToken()).toEqualTypeOf<string | undefined>()
      expectTypeOf(cookie.set('token', new Date())).toEqualTypeOf<void>()
      expectTypeOf(cookie.clear()).toEqualTypeOf<void>()

      expect(cookie.getName()).toBe(CMS_AUTH_DEFAULT_COOKIE_NAME)
      expect(cookie.getName()).toBe('cms_session')
      expect(cookie.getOptions()).toEqual({
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/'
      })
    })

    it('writes session cookie with calculated Max-Age, reads it from CookieStorage, and clears it', () => {
      const cookie = new CmsAuthCookie('  dxt_cms_sid  ', {
        domain: 'admin.example.com',
        path: '/admin'
      })
      const now = new Date('2026-12-06T10:00:00.000Z')
      const expiresAt = new Date('2026-12-06T11:00:00.000Z')

      expect(cookie.getName()).toBe('dxt_cms_sid')

      cookie.set('opaque-token-123', expiresAt, now)

      expect(writtenCookies).toHaveLength(1)
      expect(writtenCookies[0]).toMatchObject({
        key: 'dxt_cms_sid',
        value: 'opaque-token-123',
        options: {
          httpOnly: true,
          secure: true,
          sameSite: 'lax',
          path: '/admin',
          domain: 'admin.example.com',
          age: 3600
        }
      })
      expect(writtenCookies[0]?.cookie).toContain('dxt_cms_sid=opaque-token-123')
      expect(writtenCookies[0]?.cookie).toContain('Max-Age=3600')
      expect(writtenCookies[0]?.cookie).toContain('HttpOnly')
      expect(writtenCookies[0]?.cookie).toContain('Secure')

      // Simulate a fresh request carrying an incoming cookie header
      CookieStorage.reset()
      incomingCookieHeader = 'other=1; dxt_cms_sid=  stored-session-token  '
      CookieStorage.init(
        undefined,
        () => incomingCookieHeader,
        (key, value, serialized, options) => {
          writtenCookies.push({ key, value, cookie: serialized, options })
        }
      )

      // Reads stored cookie when explicit token is omitted; prefers explicit token when provided
      expect(cookie.getToken()).toBe('stored-session-token')
      expect(cookie.getToken('  explicit-token-456  ')).toBe('explicit-token-456')

      cookie.clear()
      expect(writtenCookies).toHaveLength(2)
      expect(writtenCookies[1]).toMatchObject({
        key: 'dxt_cms_sid',
        value: '',
        options: {
          httpOnly: true,
          secure: true,
          sameSite: 'lax',
          path: '/admin',
          domain: 'admin.example.com',
          age: -1
        }
      })
      expect(writtenCookies[1]?.cookie).toContain('Max-Age=-1')
    })
  })

  describe('Boundary values, zero/falsy traps, and expiration thresholds', () => {
    it('supports explicit false overrides for httpOnly and secure without dropping them', () => {
      const cookie = new CmsAuthCookie('dev_sid', {
        httpOnly: false,
        secure: false,
        sameSite: 'strict',
        path: '/'
      })

      expect(cookie.getOptions(0)).toEqual({
        httpOnly: false,
        secure: false,
        sameSite: 'strict',
        path: '/',
        age: 0
      })
    })

    it('clamps Max-Age to 0 when expiresAt is equal to or earlier than now, or when Dates are invalid', () => {
      const cookie = new CmsAuthCookie()
      const now = new Date('2026-12-06T10:00:00.000Z')

      cookie.set('token-equal', now, now)
      cookie.set('token-past', new Date('2026-12-06T09:59:00.000Z'), now)
      cookie.set('token-invalid-date', new Date('invalid'), now)

      expect(writtenCookies[0]?.options?.age).toBe(0)
      expect(writtenCookies[1]?.options?.age).toBe(0)
      expect(writtenCookies[2]?.options?.age).toBe(0)
    })

    it('ignores non-finite ageSeconds in getOptions and defaults now to Date.now() in set', () => {
      vi.useFakeTimers()
      const fixedNow = new Date('2026-12-06T12:00:00.000Z')
      vi.setSystemTime(fixedNow)

      const cookie = new CmsAuthCookie()
      expect(cookie.getOptions(Number.NaN).age).toBeUndefined()
      expect(cookie.getOptions(Number.POSITIVE_INFINITY).age).toBeUndefined()

      cookie.set('token-default-now', new Date(fixedNow.getTime() + 120_999))
      expect(writtenCookies[0]?.options?.age).toBe(120)

      vi.useRealTimers()
    })
  })

  describe('Empty, whitespace-only, nullish, and non-string inputs', () => {
    it.each([
      undefined,
      null,
      '',
      '   ',
      '\t\n'
    ])('falls back to default cookie name when cookieName is %o', (invalidName) => {
      const cookie = new CmsAuthCookie(invalidName)

      expect(cookie.getName()).toBe(CMS_AUTH_DEFAULT_COOKIE_NAME)
    })

    it('falls back to CookieStorage when explicitToken is omitted, nullish, blank, or non-string', () => {
      incomingCookieHeader = 'cms_session=cookie-token-xyz'
      const cookie = new CmsAuthCookie()

      expect(cookie.getToken(undefined)).toBe('cookie-token-xyz')
      expect(cookie.getToken(null)).toBe('cookie-token-xyz')
      expect(cookie.getToken('')).toBe('cookie-token-xyz')
      expect(cookie.getToken('   \t ')).toBe('cookie-token-xyz')
      expect(cookie.getToken(12345)).toBe('cookie-token-xyz')
      expect(cookie.getToken({})).toBe('cookie-token-xyz')
    })

    it('returns undefined when neither explicitToken nor CookieStorage provides a non-empty string', () => {
      incomingCookieHeader = 'cms_session=   '
      const cookie = new CmsAuthCookie()

      expect(cookie.getToken()).toBeUndefined()

      // CookieStorage transforms numeric-looking cookies into numbers; getToken must still return undefined safely
      CookieStorage.reset()
      CookieStorage.init(undefined, () => 'cms_session=123456')
      expect(cookie.getToken()).toBeUndefined()
    })
  })

  describe('Non-destructive merging, immutability, and security boundaries', () => {
    it('does not overwrite secure defaults when cookieOptions contains undefined properties', () => {
      const cookie = new CmsAuthCookie('cms_session', {
        httpOnly: undefined,
        secure: undefined,
        sameSite: undefined,
        path: undefined
      })

      expect(cookie.getOptions()).toEqual({
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/'
      })
    })

    it('strips disallowed age overrides and prototype pollution keys while isolating caller objects', () => {
      const maliciousPayload = JSON.parse(
        '{"domain":"example.com","age":999999,"__proto__":{"polluted":true},"constructor":{"bad":true},"prototype":{"bad":true}}'
      ) as Omit<CookieOptions, 'age'>

      const cookie = new CmsAuthCookie('sid', maliciousPayload)
      const options = cookie.getOptions()

      expect(options).toEqual({
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        path: '/',
        domain: 'example.com'
      })
      expect('polluted' in Object.prototype).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(options, 'constructor')).toBe(false)
      expect(Object.prototype.hasOwnProperty.call(options, 'prototype')).toBe(false)

      // Mutating caller input or returned options object must not affect internal options
      maliciousPayload.domain = 'evil.example.com'
      options.path = '/mutated'
      expect(cookie.getOptions().domain).toBe('example.com')
      expect(cookie.getOptions().path).toBe('/')
    })
  })

  describe('Instance isolation and SSR isomorphism', () => {
    it('isolates multiple CmsAuthCookie instances with different names and options', () => {
      incomingCookieHeader = 'admin_sid=token-a; preview_sid=token-b'

      const adminCookie = new CmsAuthCookie('admin_sid', { path: '/admin' })
      const previewCookie = new CmsAuthCookie('preview_sid', { path: '/preview', sameSite: 'strict' })

      expect(adminCookie.getToken()).toBe('token-a')
      expect(previewCookie.getToken()).toBe('token-b')
      expect(adminCookie.getOptions().path).toBe('/admin')
      expect(previewCookie.getOptions()).toMatchObject({
        path: '/preview',
        sameSite: 'strict'
      })
    })

    it('operates cleanly in SSR/non-DOM runtime without browser globals', () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)
      incomingCookieHeader = 'cms_session=ssr-token-789'

      const cookie = new CmsAuthCookie()
      expect(cookie.getToken()).toBe('ssr-token-789')

      cookie.set('ssr-new-token', new Date(Date.now() + 60_000))
      expect(writtenCookies).toHaveLength(1)
      expect(writtenCookies[0]?.cookie).toContain('cms_session=ssr-new-token')

      cookie.clear()
      expect(writtenCookies).toHaveLength(2)
      expect(writtenCookies[1]?.cookie).toContain('Max-Age=-1')
    })
  })
})
