import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { mockEvent } from 'nitro/h3'
import type { CmsApiResponse } from '@dxtmisha/cms-api'

import { createCmsTestHandler } from '../createCmsTestHandler'
import type { CmsNitroTestData } from '../../../types/cmsNitroTypes'

describe('createCmsTestHandler', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('returns standard CmsApiResponse payload when invoked via event and fetch', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-07T10:15:30.000Z'))

      const handler = createCmsTestHandler()
      const event = mockEvent('https://example.com/api/cms/test', { method: 'GET' })
      const payload = await handler(event)

      expect(payload).toEqual({
        status: 'success',
        data: {
          message: 'CMS Nitro plugin API works!',
          basePath: '/api/cms',
          timestamp: '2026-12-07T10:15:30.000Z'
        }
      })
      expectTypeOf(payload).toEqualTypeOf<CmsApiResponse<CmsNitroTestData>>()

      const response = await handler.fetch('https://example.com/api/cms/test')
      expect(response.status).toBe(200)
      await expect(response.json()).resolves.toEqual(payload)
    })

    it('uses normalized custom and root basePath inside response data payload', async () => {
      const customHandler = createCmsTestHandler({ basePath: 'custom/cms/' })
      const customPayload = await customHandler(mockEvent('https://example.com/custom/cms/test'))

      expect(customPayload.status).toBe('success')
      if (customPayload.status === 'success') {
        expect(customPayload.data.basePath).toBe('/custom/cms')
        expect(Number.isNaN(Date.parse(customPayload.data.timestamp))).toBe(false)
      }

      const rootHandler = createCmsTestHandler({ basePath: '/' })
      const rootPayload = await rootHandler(mockEvent('https://example.com/test'))

      expect(rootPayload.status).toBe('success')
      if (rootPayload.status === 'success') {
        expect(rootPayload.data.basePath).toBe('/')
      }
    })
  })

  describe('Nullish, whitespace, and immutability boundaries', () => {
    it.each([
      undefined,
      null,
      '',
      '   \t\n  '
    ])('falls back to /api/cms for %j', async (input) => {
      const handler = createCmsTestHandler({ basePath: input })
      const payload = await handler(mockEvent('https://example.com/api/cms/test'))

      expect(payload.status).toBe('success')
      if (payload.status === 'success') {
        expect(payload.data.basePath).toBe('/api/cms')
      }
    })

    it('trims surrounding whitespace and does not mutate caller options', async () => {
      const options = { basePath: '  /cms-api/  ' }
      const snapshot = { ...options }

      const handler = createCmsTestHandler(options)
      const payload = await handler(mockEvent('https://example.com/cms-api/test'))

      expect(payload.status).toBe('success')
      if (payload.status === 'success') {
        expect(payload.data.basePath).toBe('/cms-api')
      }
      expect(options).toEqual(snapshot)
    })
  })
})
