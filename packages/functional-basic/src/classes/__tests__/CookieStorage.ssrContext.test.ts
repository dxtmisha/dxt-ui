// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { CookieStorage } from '../CookieStorage'
import { ServerStorage } from '../ServerStorage'

describe('CookieStorage on the server', () => {
  let context: Record<string, unknown> | undefined
  let requestCookie = ''

  beforeEach(() => {
    context = undefined
    ServerStorage.reset()
    ServerStorage.setErrorStatus(true)
    ServerStorage.init(() => context)
    CookieStorage.init(undefined, () => requestCookie)
  })

  afterEach(() => {
    CookieStorage.reset()
    ServerStorage.reset()
    ServerStorage.setErrorStatus(false)
  })

  it('does not share cookies between requests without a request context', () => {
    requestCookie = 'session=first'
    expect(CookieStorage.get('session')).toBe('first')

    requestCookie = ''
    expect(CookieStorage.get('session')).toBeUndefined()
  })

  it('does not remember a written cookie without a request context', () => {
    requestCookie = ''
    CookieStorage.set('session', 'secret')

    expect(CookieStorage.get('session')).toBeUndefined()
  })

  it('remembers cookies inside a request context', () => {
    context = {}
    requestCookie = ''
    CookieStorage.set('session', 'secret')

    expect(CookieStorage.get('session')).toBe('secret')
  })
})
