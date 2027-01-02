// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiInstance } from '../ApiInstance'
import { ApiCache } from '../ApiCache'
import { CookieStorage } from '../CookieStorage'
import type { ApiFetch } from '../../types/apiTypes'

describe('ApiInstance ssrCookie', () => {
  const fetchMock = vi.fn()

  const getSentCookie = async (apiFetch: ApiFetch, url: string = '/api/') => {
    const api = new ApiInstance(url)
    api.setOrigin('http://localhost')
    await api.request({ global: false, ...apiFetch })

    return fetchMock.mock.calls[0][1].headers?.cookie
  }

  beforeEach(() => {
    fetchMock.mockImplementation(async () => new Response(JSON.stringify({ data: { success: true } }), {
      headers: { 'Content-Type': 'application/json' }
    }))
    vi.stubGlobal('fetch', fetchMock)
    CookieStorage.init(undefined, () => 'session=token')
    ApiCache.reset()
  })

  afterEach(() => {
    CookieStorage.reset()
    vi.unstubAllGlobals()
    fetchMock.mockReset()
  })

  it('forwards the visitor cookie to the own API by default', async () => {
    expect(await getSentCookie({ path: 'me' })).toBe('session=token')
  })

  it('keeps a cookie header set by the request', async () => {
    expect(await getSentCookie({ path: 'me', headers: { cookie: 'own=1' } })).toBe('own=1')
  })

  it('keeps a cookie header set by the fetch options in any letter case', async () => {
    await getSentCookie({ path: 'me', init: { headers: { Cookie: 'own=1' } } })

    const headers = fetchMock.mock.calls[0][1].headers

    expect(headers.Cookie).toBe('own=1')
    expect(headers.cookie).toBeUndefined()
  })

  it.each<[string, ApiFetch, string?]>([
    ['ssrCookie is false', { path: 'me', ssrCookie: false }],
    ['api is false', { path: 'https://example.com/me', api: false }],
    ['pathFull is set', { pathFull: 'https://example.com/me' }],
    ['the response is cached', { path: 'me', cache: 60 }],
    ['headers are disabled', { path: 'me', headers: null }],
    ['the base URL is external', { path: 'me' }, 'https://example.com/']
  ])('does not forward the cookie when %s', async (_, apiFetch, url) => {
    expect(await getSentCookie(apiFetch, url)).toBeUndefined()
  })
})
