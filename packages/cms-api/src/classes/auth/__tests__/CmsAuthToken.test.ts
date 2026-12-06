import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, type ErrorCenterCauseItem } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_AUTH_ERROR_GROUP } from '../../../media/errors/cmsAuthErrorCauseList'
import { CmsAuthToken } from '../CmsAuthToken'

describe('CmsAuthToken', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('exposes expected static return types and permissive isEqual signature', () => {
      expectTypeOf(CmsAuthToken.generate()).toEqualTypeOf<string>()
      expectTypeOf(CmsAuthToken.generate(64)).toEqualTypeOf<string>()
      expectTypeOf(CmsAuthToken.hash('token')).toEqualTypeOf<Promise<string>>()
      expectTypeOf(CmsAuthToken.isEqual('a', 'b')).toEqualTypeOf<boolean>()
      expectTypeOf(CmsAuthToken.isEqual(undefined, null)).toEqualTypeOf<boolean>()
      expectTypeOf(CmsAuthToken.isEqual()).toEqualTypeOf<boolean>()
    })

    it('generates unique URL-safe Base64URL opaque tokens with default 32-byte entropy', () => {
      const tokenFirst = CmsAuthToken.generate()
      const tokenSecond = CmsAuthToken.generate()

      expect(tokenFirst).toMatch(/^[A-Za-z0-9_-]{43}$/)
      expect(tokenSecond).toMatch(/^[A-Za-z0-9_-]{43}$/)
      expect(tokenSecond).not.toBe(tokenFirst)
      expect(tokenFirst).not.toMatch(/[+/=]/)
    })

    it('encodes RFC 4648 Section 5 Base64URL accurately across 1-, 2-, and 3-byte remainder tails and URL-safe symbols', () => {
      const mockGetRandomValues = (bytes: Uint8Array): Uint8Array => {
        // Starts with [0xfb, 0xff, 0xfe] -> '-__-' and ASCII 'foobar' pattern
        const seed = [0xfb, 0xff, 0xfe, 0x66, 0x6f, 0x6f, 0x62, 0x61, 0x72]
        for (let index = 0; index < bytes.length; index++) {
          bytes[index] = seed[index % seed.length]
        }

        return bytes
      }

      vi.spyOn(globalThis.crypto, 'getRandomValues').mockImplementation(
        mockGetRandomValues as typeof globalThis.crypto.getRandomValues
      )

      // 18 bytes (18 % 3 === 0): 24 Base64URL chars
      expect(CmsAuthToken.generate(18)).toBe('-__-Zm9vYmFy-__-Zm9vYmFy')
      // 16 bytes (16 % 3 === 1): 22 Base64URL chars, no '=' padding
      expect(CmsAuthToken.generate(16)).toBe('-__-Zm9vYmFy-__-Zm9vYg')
      // 17 bytes (17 % 3 === 2): 23 Base64URL chars, no '=' padding
      expect(CmsAuthToken.generate(17)).toBe('-__-Zm9vYmFy-__-Zm9vYmE')
    })

    it('hashes opaque tokens deterministically with standard lowercase SHA-256 hex digest', async () => {
      // Standard NIST SHA-256 test vector for 'abc'
      expect(await CmsAuthToken.hash('abc')).toBe(
        'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
      )

      const token = CmsAuthToken.generate()
      const digestFirst = await CmsAuthToken.hash(token)
      const digestSecond = await CmsAuthToken.hash(token)
      const digestOther = await CmsAuthToken.hash('different-token')

      expect(digestFirst).toMatch(/^[0-9a-f]{64}$/)
      expect(digestFirst).toBe(digestSecond)
      expect(digestFirst).not.toBe(digestOther)
      expect(CmsAuthToken.isEqual(digestFirst, digestSecond)).toBe(true)
      expect(CmsAuthToken.isEqual(digestFirst, digestOther)).toBe(false)
    })
  })

  describe('Boundary values, clamping thresholds, and invalid numeric inputs', () => {
    it.each([
      { input: 16, expectedLength: 22 },
      { input: 17, expectedLength: 23 },
      { input: 18, expectedLength: 24 },
      { input: 32, expectedLength: 43 },
      { input: 64, expectedLength: 86 },
      { input: 128, expectedLength: 171 }
    ])('generates exact Base64URL length $expectedLength for $input bytes', ({ input, expectedLength }) => {
      const token = CmsAuthToken.generate(input)

      expect(token).toHaveLength(expectedLength)
      expect(token).toMatch(/^[A-Za-z0-9_-]+$/)
    })

    it('clamps positive integers below 16 bytes to 16 bytes and above 128 bytes to 128 bytes', () => {
      expect(CmsAuthToken.generate(1)).toMatch(/^[A-Za-z0-9_-]{22}$/)
      expect(CmsAuthToken.generate(4)).toMatch(/^[A-Za-z0-9_-]{22}$/)
      expect(CmsAuthToken.generate(15)).toMatch(/^[A-Za-z0-9_-]{22}$/)

      expect(CmsAuthToken.generate(129)).toMatch(/^[A-Za-z0-9_-]{171}$/)
      expect(CmsAuthToken.generate(500)).toMatch(/^[A-Za-z0-9_-]{171}$/)
      expect(CmsAuthToken.generate(100_000)).toMatch(/^[A-Za-z0-9_-]{171}$/)
    })

    it.each([
      0,
      -1,
      -32,
      16.5,
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
      undefined
    ])('falls back to default 32 bytes (43 chars) when byteLength is %s', (invalidLength) => {
      const token = CmsAuthToken.generate(invalidLength)

      expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/)
    })
  })

  describe('Empty, whitespace-only, nullish, and non-string inputs', () => {
    it('throws cms-auth:unauthorized via ErrorCenter without exposing token payload when hashing empty or non-string inputs', async () => {
      const capturedCauses: ErrorCenterCauseItem[] = []
      ErrorCenter.addHandler(CMS_AUTH_ERROR_GROUP, (cause) => {
        capturedCauses.push(cause)
      })

      await expect(CmsAuthToken.hash('')).rejects.toThrow()
      await expect(CmsAuthToken.hash(undefined as unknown as string)).rejects.toThrow()
      await expect(CmsAuthToken.hash(null as unknown as string)).rejects.toThrow()
      await expect(CmsAuthToken.hash(123 as unknown as string)).rejects.toThrow()

      expect(capturedCauses).toHaveLength(4)
      for (const cause of capturedCauses) {
        expect(cause.group).toBe(CMS_AUTH_ERROR_GROUP)
        expect(cause.code).toBe('unauthorized')
        expect(cause.details).toBeUndefined()
      }
    })

    it('preserves intentional whitespace without trimming when hashing non-empty strings', async () => {
      const whitespaceDigest = await CmsAuthToken.hash('   ')
      const paddedDigest = await CmsAuthToken.hash(' token ')
      const trimmedDigest = await CmsAuthToken.hash('token')

      expect(whitespaceDigest).toMatch(/^[0-9a-f]{64}$/)
      expect(paddedDigest).toMatch(/^[0-9a-f]{64}$/)
      expect(paddedDigest).not.toBe(trimmedDigest)
    })

    it('returns false safely from isEqual when inputs are omitted, nullish, or non-string', () => {
      expect(CmsAuthToken.isEqual()).toBe(false)
      expect(CmsAuthToken.isEqual(undefined, undefined)).toBe(false)
      expect(CmsAuthToken.isEqual(null, null)).toBe(false)
      expect(CmsAuthToken.isEqual('token', undefined)).toBe(false)
      expect(CmsAuthToken.isEqual(undefined, 'token')).toBe(false)
      expect(CmsAuthToken.isEqual('token', null)).toBe(false)
      expect(CmsAuthToken.isEqual(123, 123)).toBe(false)
      expect(CmsAuthToken.isEqual('123', 123)).toBe(false)
      expect(CmsAuthToken.isEqual(false, false)).toBe(false)
      expect(CmsAuthToken.isEqual({}, {})).toBe(false)
      expect(CmsAuthToken.isEqual(['a'], ['a'])).toBe(false)
    })

    it('handles empty strings consistently in isEqual', () => {
      expect(CmsAuthToken.isEqual('', '')).toBe(true)
      expect(CmsAuthToken.isEqual('', 'a')).toBe(false)
      expect(CmsAuthToken.isEqual('a', '')).toBe(false)
    })
  })

  describe('Security boundaries, constant-time comparison, and Web Crypto failures', () => {
    it('detects single-character differences, length mismatches, and NUL-byte padding traps', () => {
      expect(CmsAuthToken.isEqual('abc123', 'abc123')).toBe(true)
      expect(CmsAuthToken.isEqual('xbc123', 'abc123')).toBe(false)
      expect(CmsAuthToken.isEqual('abx123', 'abc123')).toBe(false)
      expect(CmsAuthToken.isEqual('abc124', 'abc123')).toBe(false)
      expect(CmsAuthToken.isEqual('abc123', 'abc1234')).toBe(false)
      expect(CmsAuthToken.isEqual('abc1234', 'abc123')).toBe(false)
      // NUL-byte padding must not spoof equality despite XORing with 0
      expect(CmsAuthToken.isEqual('abc', 'abc\0')).toBe(false)
      expect(CmsAuthToken.isEqual('abc\0', 'abc')).toBe(false)
      expect(CmsAuthToken.isEqual('abc\0', 'abc\0')).toBe(true)
      expect(CmsAuthToken.isEqual('a\0b', 'a\0c')).toBe(false)
    })

    it.each([
      { label: 'global crypto is undefined', mockCrypto: undefined },
      { label: 'crypto.subtle is missing', mockCrypto: { getRandomValues: vi.fn() } },
      { label: 'crypto.subtle.digest is not a function', mockCrypto: { subtle: {}, getRandomValues: vi.fn() } },
      { label: 'crypto.getRandomValues is not a function', mockCrypto: { subtle: { digest: vi.fn() } } }
    ])('throws cms-auth:cryptoUnavailable when $label', async ({ mockCrypto }) => {
      const capturedCauses: ErrorCenterCauseItem[] = []
      ErrorCenter.addHandler(CMS_AUTH_ERROR_GROUP, (cause) => {
        capturedCauses.push(cause)
      })

      vi.stubGlobal('crypto', mockCrypto)

      expect(() => CmsAuthToken.generate()).toThrow()
      await expect(CmsAuthToken.hash('valid-token')).rejects.toThrow()

      expect(capturedCauses).toHaveLength(2)
      expect(capturedCauses[0]?.group).toBe(CMS_AUTH_ERROR_GROUP)
      expect(capturedCauses[0]?.code).toBe('cryptoUnavailable')
      expect(capturedCauses[1]?.group).toBe(CMS_AUTH_ERROR_GROUP)
      expect(capturedCauses[1]?.code).toBe('cryptoUnavailable')
    })
  })

  describe('Multilingual, Unicode, and multi-byte UTF-8 handling', () => {
    it('hashes and compares Cyrillic, Vietnamese diacritics, CJK, and Emoji accurately', async () => {
      const samples = [
        'Привет-токен-сессии',
        'mã-xác-thực-tiếng-Việt',
        '日本語セッショントークン',
        '🚀🔐👨‍👩‍👧‍👦'
      ]

      for (const sample of samples) {
        const digest = await CmsAuthToken.hash(sample)

        expect(digest).toMatch(/^[0-9a-f]{64}$/)
        expect(CmsAuthToken.isEqual(sample, sample)).toBe(true)
        expect(CmsAuthToken.isEqual(sample, `${sample}!`)).toBe(false)
      }
    })

    it('distinguishes differing UTF-8 byte sequences (NFC vs NFD) in isEqual and hash', async () => {
      const nfc = 'caf\u00e9'
      const nfd = 'cafe\u0301'

      expect(CmsAuthToken.isEqual(nfc, nfd)).toBe(false)
      expect(await CmsAuthToken.hash(nfc)).not.toBe(await CmsAuthToken.hash(nfd))
    })
  })

  describe('Concurrency and SSR isomorphism', () => {
    it('isolates concurrent hash calls without cross-request contamination', async () => {
      const tokens = Array.from({ length: 20 }, (_, index) => `session-token-${index}`)
      const concurrentDigests = await Promise.all(
        tokens.map(token => CmsAuthToken.hash(token))
      )

      const sequentialDigests: string[] = []
      for (const token of tokens) {
        sequentialDigests.push(await CmsAuthToken.hash(token))
      }

      expect(concurrentDigests).toEqual(sequentialDigests)
      expect(new Set(concurrentDigests).size).toBe(tokens.length)
    })

    it('operates identically without browser globals (SSR / Edge runtime safety)', async () => {
      vi.stubGlobal('window', undefined)
      vi.stubGlobal('document', undefined)

      const token = CmsAuthToken.generate()
      const digest = await CmsAuthToken.hash(token)

      expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/)
      expect(digest).toMatch(/^[0-9a-f]{64}$/)
      expect(CmsAuthToken.isEqual(token, token)).toBe(true)
    })
  })
})
