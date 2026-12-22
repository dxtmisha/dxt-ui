import { afterEach, beforeAll, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsEmail } from '../CmsEmail'
import { CmsSms } from '../CmsSms'
import { registerCmsErrorCauses } from '../../functions/registerCmsErrorCauses'
import type { CmsNotificationResult, CmsSmsNormalizedMessage } from '../../types/cmsNotificationTypes'

describe('CmsSms', () => {
  beforeAll(() => {
    registerCmsErrorCauses()
  })

  afterEach(() => {
    CmsSms.reset()
    CmsEmail.reset()
    vi.restoreAllMocks()
  })

  describe('Default no-op behavior when unconfigured', () => {
    it('returns { sent: false } and reports isConfigured() as false', async () => {
      expect(CmsSms.isConfigured()).toBe(false)

      const result = await CmsSms.send({
        to: '+84901234567',
        text: 'Verification code: 123456'
      })

      expectTypeOf(result).toEqualTypeOf<CmsNotificationResult>()
      expect(result).toEqual({ sent: false })
    })
  })

  describe('init, normalization, isolation, and delivery', () => {
    it('normalizes E.164 phone numbers, deduplicates recipients, and keeps alphanumeric defaultFrom', async () => {
      const listener = vi.fn(async (_message: CmsSmsNormalizedMessage) => ({
        sent: true,
        id: 'sms-456',
        provider: 'mock-sms'
      }))

      const initReturn = CmsSms.init(listener, '  DXT-CMS  ')
      expect(initReturn).toBe(CmsSms)
      expect(CmsSms.isConfigured()).toBe(true)

      const result = await CmsSms.send({
        to: ['+84 90 123 4567', '84901234567', '+1 (415) 555-0100'],
        text: '  Your OTP is 482910  ',
        group: '  auth:otp  ',
        metadata: { attempt: 1 }
      })

      expect(result).toEqual({
        sent: true,
        id: 'sms-456',
        provider: 'mock-sms'
      })
      expect(listener).toHaveBeenCalledWith({
        to: ['84901234567', '14155550100'],
        from: 'DXT-CMS',
        text: 'Your OTP is 482910',
        group: 'auth:otp',
        metadata: { attempt: 1 }
      })
    })

    it('keeps CmsSms and CmsEmail static state strictly isolated', () => {
      CmsEmail.init(() => true, 'noreply@example.com')
      expect(CmsEmail.isConfigured()).toBe(true)
      expect(CmsSms.isConfigured()).toBe(false)

      CmsSms.init(() => true, 'DXT-SMS')
      CmsEmail.reset()
      expect(CmsEmail.isConfigured()).toBe(false)
      expect(CmsSms.isConfigured()).toBe(true)
    })
  })

  describe('validation and error routing', () => {
    it('throws cms-sms:config on blank defaultFrom', () => {
      expect(() => CmsSms.init(() => true, '   ')).toThrow(ErrorCenterError)

      try {
        CmsSms.init(() => true, '   ')
      } catch (error) {
        expect(error).toBeInstanceOf(ErrorCenterError)
        expect((error as ErrorCenterError).getCode()).toBe('config')
        expect((error as ErrorCenterError).getGroup()).toBe('cms-sms')
      }
    })

    it('throws cms-sms:invalidRecipient on invalid phone number or sender control chars', async () => {
      CmsSms.init(() => true)

      await expect(CmsSms.send({
        to: 'not-a-phone',
        text: 'Hello'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-sms', code: 'invalidRecipient' } })

      await expect(CmsSms.send({
        to: [],
        text: 'Hello'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-sms', code: 'invalidRecipient' } })

      await expect(CmsSms.send({
        to: '+84901234567',
        from: 'DXT\r\nBAD',
        text: 'Hello'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-sms', code: 'invalidRecipient' } })

      expect(() => CmsSms.init(() => true, 'DXT\0CMS')).toThrow(ErrorCenterError)
    })

    it('throws cms-sms:invalidMessage on empty text body', async () => {
      CmsSms.init(() => true)

      await expect(CmsSms.send({
        to: '+84901234567',
        text: '   '
      })).rejects.toMatchObject({ causeItem: { group: 'cms-sms', code: 'invalidMessage' } })
    })

    it('routes unexpected provider exceptions through cms-sms:send', async () => {
      CmsSms.init(async () => {
        throw new Error('SMS gateway timeout')
      })

      await expect(CmsSms.send({
        to: '+84901234567',
        text: 'Hello'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-sms', code: 'send' } })
    })
  })
})
