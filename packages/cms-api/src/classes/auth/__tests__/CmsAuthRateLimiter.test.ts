import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter } from '@dxtmisha/functional-basic'

import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CmsStorage } from '../../CmsStorage'
import { CmsAuthRateLimiter } from '../CmsAuthRateLimiter'
import type { CmsAuthRateLimitStatus } from '../../../types/cmsAuthTypes'

describe('CmsAuthRateLimiter', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    CmsStorage.reset()
  })

  afterEach(() => {
    CmsStorage.reset()
    ErrorCenter.reset()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('uses default thresholds (5 attempts, 15m window/lockout) and exposes expected return types', async () => {
      const limiter = new CmsAuthRateLimiter()
      const start = 1_000_000

      expectTypeOf(limiter.isAllowed('login:id:user')).toEqualTypeOf<Promise<boolean>>()
      expectTypeOf(limiter.getStatus('login:id:user')).toEqualTypeOf<Promise<CmsAuthRateLimitStatus>>()
      expectTypeOf(limiter.consumeFailure('login:id:user')).toEqualTypeOf<Promise<CmsAuthRateLimitStatus>>()
      expectTypeOf(limiter.verify('login:id:user')).toEqualTypeOf<Promise<CmsAuthRateLimitStatus>>()
      expectTypeOf(limiter.resetKey('login:id:user')).toEqualTypeOf<Promise<void>>()
      expectTypeOf(limiter.clear()).toEqualTypeOf<Promise<void>>()

      expect(await limiter.getStatus('login:id:default', start)).toEqual({
        allowed: true,
        remaining: 5,
        retryAfterMs: 0
      })

      expect((await limiter.consumeFailure('login:id:default', start)).remaining).toBe(4)
      expect((await limiter.consumeFailure('login:id:default', start + 1_000)).remaining).toBe(3)
      expect((await limiter.consumeFailure('login:id:default', start + 2_000)).remaining).toBe(2)
      expect((await limiter.consumeFailure('login:id:default', start + 3_000)).remaining).toBe(1)

      const locked = await limiter.consumeFailure('login:id:default', start + 4_000)
      expect(locked).toEqual({
        allowed: false,
        remaining: 0,
        retryAfterMs: 15 * 60 * 1000,
        lockedUntil: start + 4_000 + 15 * 60 * 1000
      })
    })

    it('tracks failed attempts via CmsStorage, locks out on threshold, and unlocks after lockout duration', async () => {
      const limiter = new CmsAuthRateLimiter(3, 60_000, 120_000)
      const start = 1_000_000

      expect(await limiter.isAllowed('login:id:admin@example.com', start)).toBe(true)
      expect((await limiter.consumeFailure('login:id:admin@example.com', start)).remaining).toBe(2)
      expect((await limiter.consumeFailure('login:id:admin@example.com', start + 1_000)).remaining).toBe(1)

      const locked = await limiter.consumeFailure('login:id:admin@example.com', start + 2_000)
      expect(locked.allowed).toBe(false)
      expect(locked.remaining).toBe(0)
      expect(locked.retryAfterMs).toBe(120_000)
      expect(locked.lockedUntil).toBe(start + 122_000)

      await expect(limiter.verify('login:id:admin@example.com', start + 5_000)).rejects.toThrow()

      // After lockout expires
      const afterLockout = await limiter.getStatus('login:id:admin@example.com', start + 122_000)
      expect(afterLockout).toEqual({
        allowed: true,
        remaining: 3,
        retryAfterMs: 0
      })
    })

    it('uses Date.now() by default and does not mutate counters during getStatus or isAllowed reads', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(5_000_000)

      const limiter = new CmsAuthRateLimiter(3, 60_000, 120_000)

      await limiter.consumeFailure('login:id:alice')
      expect(await limiter.isAllowed('login:id:alice')).toBe(true)
      expect(await limiter.isAllowed('login:id:alice')).toBe(true)
      expect(await limiter.verify('login:id:alice')).toEqual({
        allowed: true,
        remaining: 2,
        retryAfterMs: 0
      })
      expect((await limiter.getStatus('login:id:alice')).remaining).toBe(2)
    })
  })

  describe('Boundary values, window expiration, and lockout transitions', () => {
    it('keeps a fixed window until windowExpiresAt and resets counters once the window expires', async () => {
      const limiter = new CmsAuthRateLimiter(3, 10_000, 30_000)
      const start = 100_000

      expect((await limiter.consumeFailure('user', start)).remaining).toBe(2)
      expect((await limiter.consumeFailure('user', start + 9_999)).remaining).toBe(1)

      // Exact window boundary resets quota cleanly
      expect(await limiter.getStatus('user', start + 10_000)).toEqual({
        allowed: true,
        remaining: 3,
        retryAfterMs: 0
      })

      expect(await limiter.consumeFailure('user', start + 10_000)).toEqual({
        allowed: true,
        remaining: 2,
        retryAfterMs: 0
      })
    })

    it('preserves existing lockedUntil on repeated consumeFailure calls during active lockout', async () => {
      const limiter = new CmsAuthRateLimiter(2, 60_000, 30_000)
      const start = 10_000

      await limiter.consumeFailure('user', start)
      const firstLock = await limiter.consumeFailure('user', start + 1_000)
      expect(firstLock.lockedUntil).toBe(start + 31_000)

      const repeatedLock = await limiter.consumeFailure('user', start + 10_000)
      expect(repeatedLock).toEqual({
        allowed: false,
        remaining: 0,
        retryAfterMs: 21_000,
        lockedUntil: start + 31_000
      })
    })

    it('restores full remaining quota after lockout expires even when windowMs > lockoutMs and record stays in store', async () => {
      const externalMap = new Map<string, unknown>()
      CmsStorage.init(
        async (key: string, group?: string) => externalMap.get(`${group ?? ''}:${key}`),
        async (key: string, value: unknown, _ttlMs?: number, group?: string) => {
          externalMap.set(`${group ?? ''}:${key}`, value)
        }
      )

      // windowMs (60s) > lockoutMs (10s), and external store does not auto-evict on TTL
      const limiter = new CmsAuthRateLimiter(2, 60_000, 10_000)
      const start = 50_000

      await limiter.consumeFailure('user', start)
      await limiter.consumeFailure('user', start + 1_000)

      // After lockout ends (start + 11_000), still before windowExpiresAt (start + 60_000)
      expect(await limiter.getStatus('user', start + 11_000)).toEqual({
        allowed: true,
        remaining: 2,
        retryAfterMs: 0
      })
      expect(await limiter.consumeFailure('user', start + 11_000)).toEqual({
        allowed: true,
        remaining: 1,
        retryAfterMs: 0
      })
    })
  })

  describe('Storage integration, resetKey, clear, and boundary keys', () => {
    it('automatically uses external CmsStorage listeners and resetKey clears only the targeted key', async () => {
      const externalMap = new Map<string, unknown>()
      const setSpy = vi.fn(async (key: string, value: unknown, _ttlMs?: number, group?: string) => {
        externalMap.set(`${group ?? ''}:${key}`, value)
      })

      CmsStorage.init(
        async (key: string, group?: string) => externalMap.get(`${group ?? ''}:${key}`),
        setSpy,
        async (key: string, group?: string) => {
          externalMap.delete(`${group ?? ''}:${key}`)
        }
      )

      const limiter = new CmsAuthRateLimiter(2)
      const now = 200_000

      await limiter.consumeFailure('login:id:user1', now)
      await limiter.consumeFailure('login:id:user2', now)

      expect(setSpy).toHaveBeenCalledWith(
        'login:id:user1',
        expect.objectContaining({ attempts: 1 }),
        expect.any(Number),
        'auth:rate-limit'
      )

      await limiter.resetKey('login:id:user1')
      expect((await limiter.getStatus('login:id:user1', now)).remaining).toBe(2)
      expect((await limiter.getStatus('login:id:user2', now)).remaining).toBe(1)
    })

    it('isolates rate-limit buckets by storageGroup and clears only its own group', async () => {
      const limiterA = new CmsAuthRateLimiter(2, undefined, undefined, 'auth:a')
      const limiterB = new CmsAuthRateLimiter(2, undefined, undefined, 'auth:b')
      const now = 300_000

      await limiterA.consumeFailure('user', now)
      await limiterB.consumeFailure('user', now)

      await limiterA.clear()
      expect((await limiterA.getStatus('user', now)).remaining).toBe(2)
      expect((await limiterB.getStatus('user', now)).remaining).toBe(1)
    })

    it('handles empty or whitespace-only keys without throwing', async () => {
      const limiter = new CmsAuthRateLimiter(2)

      expect(await limiter.isAllowed('')).toBe(true)
      expect(await limiter.isAllowed('   ')).toBe(true)
      await expect(limiter.resetKey('')).resolves.toBeUndefined()
    })
  })
})
