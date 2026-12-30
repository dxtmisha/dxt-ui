import { describe, expect, it } from 'vitest'

import { CmsSessionItem } from '../CmsSessionItem'
import type { CmsSession } from '../../types/user/cmsSessionTypes'

const sampleSession: CmsSession = {
  id: 12,
  systemStatus: 'active',
  createdAt: '2026-12-19T15:39:45.290Z',
  updatedAt: '2026-12-19T15:39:45.290Z',
  userId: 1,
  expiresAt: '2026-12-26T15:39:45.290Z',
  lastUsedAt: '2026-12-19T15:39:45.290Z',
  revokedAt: null,
  ipAddress: '127.0.0.1',
  userAgent: 'curl/8.7.1',
  metadata: { device: 'desktop' }
}

describe('CmsSessionItem', () => {
  it('handles empty and null initialization', () => {
    const emptyItem = new CmsSessionItem()
    const nullItem = new CmsSessionItem(null)

    expect(emptyItem.hasData()).toBe(false)
    expect(emptyItem.isActive()).toBe(false)
    expect(emptyItem.isExpired()).toBe(false)
    expect(emptyItem.isRevoked()).toBe(false)
    expect(emptyItem.getData()).toBeUndefined()
    expect(emptyItem.getId()).toBeUndefined()
    expect(emptyItem.getUserId()).toBeUndefined()
    expect(emptyItem.getSystemStatus()).toBeUndefined()
    expect(emptyItem.getCreatedAt()).toBeUndefined()
    expect(emptyItem.getUpdatedAt()).toBeUndefined()
    expect(emptyItem.getExpiresAt()).toBeUndefined()
    expect(emptyItem.getLastUsedAt()).toBeUndefined()
    expect(emptyItem.getRevokedAt()).toBeUndefined()
    expect(emptyItem.getIpAddress()).toBeUndefined()
    expect(emptyItem.getUserAgent()).toBeUndefined()
    expect(emptyItem.getMetadata()).toBeUndefined()

    expect(nullItem.hasData()).toBe(false)
  })

  it('exposes session getters and status checks', () => {
    const item = new CmsSessionItem(sampleSession)
    const now = new Date('2026-12-20T00:00:00.000Z')

    expect(item.hasData()).toBe(true)
    expect(item.isActive(now)).toBe(true)
    expect(item.isExpired(now)).toBe(false)
    expect(item.isRevoked()).toBe(false)
    expect(item.getId()).toBe(12)
    expect(item.getUserId()).toBe(1)
    expect(item.getSystemStatus()).toBe('active')
    expect(item.getCreatedAt()).toBe('2026-12-19T15:39:45.290Z')
    expect(item.getUpdatedAt()).toBe('2026-12-19T15:39:45.290Z')
    expect(item.getExpiresAt()).toBe('2026-12-26T15:39:45.290Z')
    expect(item.getLastUsedAt()).toBe('2026-12-19T15:39:45.290Z')
    expect(item.getRevokedAt()).toBeNull()
    expect(item.getIpAddress()).toBe('127.0.0.1')
    expect(item.getUserAgent()).toBe('curl/8.7.1')
    expect(item.getMetadata()).toEqual({ device: 'desktop' })
  })

  it('detects revoked and expired sessions as inactive', () => {
    const revokedItem = new CmsSessionItem({
      ...sampleSession,
      revokedAt: '2026-12-20T00:00:00.000Z'
    })

    expect(revokedItem.isRevoked()).toBe(true)
    expect(revokedItem.isActive(new Date('2026-12-20T00:00:00.000Z'))).toBe(false)
    expect(revokedItem.getRevokedAt()).toBe('2026-12-20T00:00:00.000Z')

    const activeItem = new CmsSessionItem(sampleSession)
    const expiredAt = new Date('2026-12-26T15:39:45.290Z')
    expect(activeItem.isExpired(expiredAt)).toBe(true)
    expect(activeItem.isActive(expiredAt)).toBe(false)
  })

  it('fails closed when expiresAt is empty/invalid or reference date is invalid', () => {
    const emptyExpiresItem = new CmsSessionItem({
      ...sampleSession,
      expiresAt: ''
    })
    const invalidExpiresItem = new CmsSessionItem({
      ...sampleSession,
      expiresAt: 'invalid-date'
    })
    const validItem = new CmsSessionItem(sampleSession)
    const now = new Date('2026-12-20T00:00:00.000Z')

    expect(emptyExpiresItem.isExpired(now)).toBe(true)
    expect(emptyExpiresItem.isActive(now)).toBe(false)

    expect(invalidExpiresItem.isExpired(now)).toBe(true)
    expect(invalidExpiresItem.isActive(now)).toBe(false)

    expect(validItem.isExpired(new Date('invalid'))).toBe(true)
    expect(validItem.isActive(new Date('invalid'))).toBe(false)
    expect(validItem.getData()).toEqual(sampleSession)
  })
})
