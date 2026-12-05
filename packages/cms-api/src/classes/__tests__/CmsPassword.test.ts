import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { CmsPassword } from '../CmsPassword'
import { registerCmsErrorCauses } from '../../functions/registerCmsErrorCauses'

describe('CmsPassword', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
  })

  afterEach(() => {
    CmsPassword.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Built-in Web Crypto PBKDF2 hashing and verification', () => {
    it('hashes passwords with unique random salts and verifies matches accurately', async () => {
      const hashFirst = await CmsPassword.hash('SecretPass123!')
      const hashSecond = await CmsPassword.hash('SecretPass123!')

      expectTypeOf(hashFirst).toEqualTypeOf<string>()
      expectTypeOf<Parameters<typeof CmsPassword.verify>>().toEqualTypeOf<[password?: unknown, hash?: unknown]>()
      expect(hashFirst).toMatch(/^pbkdf2\$sha256\$100000\$[0-9a-f]{32}\$[0-9a-f]{64}$/)
      expect(hashSecond).not.toBe(hashFirst)

      expect(await CmsPassword.verify('SecretPass123!', hashFirst)).toBe(true)
      expect(await CmsPassword.verify('SecretPass123!', hashSecond)).toBe(true)
      expect(await CmsPassword.verify('WrongPass123!', hashFirst)).toBe(false)
    })

    it('preserves whitespace and handles Unicode, Cyrillic, Vietnamese diacritics, and Emoji accurately', async () => {
      const spacedHash = await CmsPassword.hash('  spaced pass  ')
      expect(await CmsPassword.verify('  spaced pass  ', spacedHash)).toBe(true)
      expect(await CmsPassword.verify('spaced pass', spacedHash)).toBe(false)

      const unicodePassword = 'Пароль$tiếngViệt🚀'
      const unicodeHash = await CmsPassword.hash(unicodePassword)
      expect(await CmsPassword.verify(unicodePassword, unicodeHash)).toBe(true)
      expect(await CmsPassword.verify('Пароль$tiengViet🚀', unicodeHash)).toBe(false)
    })
  })

  describe('Pluggable external listeners (init & reset)', () => {
    it('delegates hashing and verification to custom sync/async providers and restores defaults on reset', async () => {
      const hashListener = vi.fn(async (password: string) => `$argon2id$mock$${password}`)
      const verifyListener = vi.fn(async (password: string, hash: string) => hash === `$argon2id$mock$${password}`)

      const initReturn = CmsPassword.init(hashListener, verifyListener)
      expect(initReturn).toBe(CmsPassword)

      const customHash = await CmsPassword.hash('my-password')
      expect(customHash).toBe('$argon2id$mock$my-password')
      expect(hashListener).toHaveBeenCalledWith('my-password')

      expect(await CmsPassword.verify('my-password', customHash)).toBe(true)
      expect(await CmsPassword.verify('other', customHash)).toBe(false)
      expect(verifyListener).toHaveBeenCalledTimes(2)

      CmsPassword.reset()

      const builtInHash = await CmsPassword.hash('my-password')
      expect(builtInHash.startsWith('pbkdf2$sha256$')).toBe(true)
      expect(await CmsPassword.verify('my-password', builtInHash)).toBe(true)
    })

    it('falls back independently when only one listener is registered via init()', async () => {
      const verifySpy = vi.fn((password: string, hash: string) => password === 'ok' && hash === 'custom-hash')
      CmsPassword.init(undefined, verifySpy)

      const defaultHash = await CmsPassword.hash('ok')
      expect(defaultHash.startsWith('pbkdf2$sha256$')).toBe(true)
      expect(await CmsPassword.verify('ok', 'custom-hash')).toBe(true)
      expect(verifySpy).toHaveBeenCalledWith('ok', 'custom-hash')
    })
  })

  describe('Validation, permissive verify inputs, malformed hashes & environment guards', () => {
    it('throws ErrorCenterThrow on empty password during hash and returns false for omitted, nullish, non-string, or malformed verify inputs', async () => {
      await expect(CmsPassword.hash('')).rejects.toThrow()

      expect(await CmsPassword.verify()).toBe(false)
      expect(await CmsPassword.verify(undefined, null)).toBe(false)
      expect(await CmsPassword.verify(123, 'pbkdf2$sha256$100000$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', null)).toBe(false)
      expect(await CmsPassword.verify('', 'pbkdf2$sha256$100000$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', '')).toBe(false)
      expect(await CmsPassword.verify('password', 'invalid-format')).toBe(false)
      expect(await CmsPassword.verify('password', 'scrypt$sha256$100000$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha512$100000$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$0$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$0100000$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$1e5$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$100000.0$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$99999999$aa$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$100000$abc$bb')).toBe(false)
      expect(await CmsPassword.verify('password', 'pbkdf2$sha256$100000$zzzz$bb')).toBe(false)
    })

    it('detects single-character tampering in salt or digest cleanly', async () => {
      const validHash = await CmsPassword.hash('integrity-check')
      const parts = validHash.split('$')
      const flippedSaltChar = parts[3].startsWith('0') ? '1' : '0'
      const flippedDigestChar = parts[4].startsWith('0') ? '1' : '0'
      const tamperedSaltHash = `${parts[0]}$${parts[1]}$${parts[2]}$${flippedSaltChar}${parts[3].slice(1)}$${parts[4]}`
      const tamperedDigestHash = `${parts[0]}$${parts[1]}$${parts[2]}$${parts[3]}$${flippedDigestChar}${parts[4].slice(1)}`

      expect(await CmsPassword.verify('integrity-check', tamperedSaltHash)).toBe(false)
      expect(await CmsPassword.verify('integrity-check', tamperedDigestHash)).toBe(false)
    })

    it('throws unavailable error when Web Crypto API is missing and no listener is set', async () => {
      vi.stubGlobal('crypto', undefined)

      await expect(CmsPassword.hash('password')).rejects.toThrow()
      await expect(CmsPassword.verify('password', 'pbkdf2$sha256$10$aa$bb')).rejects.toThrow()
    })
  })
})
