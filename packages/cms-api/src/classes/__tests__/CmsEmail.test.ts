import { afterEach, beforeAll, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsEmail } from '../CmsEmail'
import { registerCmsErrorCauses } from '../../functions/registerCmsErrorCauses'
import type { CmsEmailNormalizedMessage, CmsNotificationResult } from '../../types/cmsNotificationTypes'

describe('CmsEmail', () => {
  beforeAll(() => {
    registerCmsErrorCauses()
  })

  afterEach(() => {
    CmsEmail.reset()
    vi.restoreAllMocks()
  })

  describe('Default no-op behavior when unconfigured', () => {
    it('returns { sent: false } and reports isConfigured() as false', async () => {
      expect(CmsEmail.isConfigured()).toBe(false)

      const result = await CmsEmail.send({
        to: 'user@example.com',
        subject: 'Hello',
        text: 'Welcome!'
      })

      expectTypeOf(result).toEqualTypeOf<CmsNotificationResult>()
      expect(result).toEqual({ sent: false })
    })
  })

  describe('init, normalization, delivery, and reset', () => {
    it('validates, normalizes, deduplicates recipients, applies defaultFrom, and normalizes return values', async () => {
      const listener = vi.fn(async (_message: CmsEmailNormalizedMessage) => ({
        sent: true,
        id: 'email-123',
        provider: 'mock-smtp',
        metadata: { accepted: 2, __proto__: { polluted: true } }
      }))

      const initReturn = CmsEmail.init(listener, '  NoReply@Example.com  ')
      expect(initReturn).toBe(CmsEmail)
      expect(CmsEmail.isConfigured()).toBe(true)

      const result = await CmsEmail.send({
        to: ['  User@Example.COM ', 'user@example.com', 'Admin@Example.com'],
        cc: ['CC@Example.com', 'cc@example.com'],
        bcc: '  Audit@Example.com ',
        replyTo: '  Support@Example.com ',
        subject: '  Password Reset  ',
        text: '  Click the link  ',
        html: '  <p>Click the link</p>  ',
        group: '  auth:reset  ',
        attachments: [
          {
            filename: '  guide.txt  ',
            content: 'hello',
            contentType: '  text/plain  '
          }
        ],
        metadata: { requestId: 'req-1' }
      })

      expect(result).toEqual({
        sent: true,
        id: 'email-123',
        provider: 'mock-smtp',
        metadata: { accepted: 2 }
      })
      expect(listener).toHaveBeenCalledWith({
        to: ['user@example.com', 'admin@example.com'],
        cc: ['cc@example.com'],
        bcc: ['audit@example.com'],
        from: 'noreply@example.com',
        replyTo: 'support@example.com',
        subject: 'Password Reset',
        text: 'Click the link',
        html: '<p>Click the link</p>',
        group: 'auth:reset',
        attachments: [
          {
            filename: 'guide.txt',
            content: 'hello',
            contentType: 'text/plain'
          }
        ],
        metadata: { requestId: 'req-1' }
      })

      CmsEmail.reset()
      expect(CmsEmail.isConfigured()).toBe(false)
    })

    it('supports void and boolean listener return values and resets when init() is called without listener', async () => {
      CmsEmail.init(() => undefined)
      expect(await CmsEmail.send({ to: 'a@b.com', subject: 'S', text: 'Body' })).toEqual({ sent: true })

      CmsEmail.init(async () => false)
      expect(await CmsEmail.send({ to: 'a@b.com', subject: 'S', html: '<p>Body</p>' })).toEqual({ sent: false })

      CmsEmail.init(undefined)
      expect(CmsEmail.isConfigured()).toBe(false)
    })
  })

  describe('validation and error routing', () => {
    it('throws cms-email:config on invalid defaultFrom', () => {
      expect(() => CmsEmail.init(() => true, 'not-an-email')).toThrow(ErrorCenterError)

      try {
        CmsEmail.init(() => true, '   ')
      } catch (error) {
        expect(error).toBeInstanceOf(ErrorCenterError)
        expect((error as ErrorCenterError).getCode()).toBe('config')
        expect((error as ErrorCenterError).getGroup()).toBe('cms-email')
      }
    })

    it('throws cms-email:invalidRecipient on invalid recipient or sender email', async () => {
      CmsEmail.init(() => true)

      await expect(CmsEmail.send({
        to: 'bad-email',
        subject: 'Hi',
        text: 'Body'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidRecipient' } })

      await expect(CmsEmail.send({
        to: [],
        subject: 'Hi',
        text: 'Body'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidRecipient' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        from: 'invalid-from',
        subject: 'Hi',
        text: 'Body'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidRecipient' } })
    })

    it('throws cms-email:invalidMessage on missing subject, body, control chars, or malformed attachment', async () => {
      CmsEmail.init(() => true)

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: '   ',
        text: 'Body'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject\r\nBcc: attacker@evil.com',
        text: 'Body'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject',
        text: 'Body',
        attachments: [{ filename: '   ', content: 'data' }]
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject',
        text: 'Body',
        attachments: [{ filename: 'file.txt\r\nX-Test: 1', content: 'data' }]
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject',
        text: 'Body',
        attachments: [{ filename: 'file.txt', content: 'data', contentType: 'text/plain\nX-Bad: 1' }]
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject',
        text: 'Body',
        attachments: [{ filename: 'file.txt', content: 123 as unknown as string }]
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })
    })

    it('drops whitespace-only result id/provider and treats null cc/bcc as omitted', async () => {
      const listener = vi.fn(async () => ({
        sent: true,
        id: '   ',
        provider: '   '
      }))
      CmsEmail.init(listener)

      const result = await CmsEmail.send({
        to: 'user@example.com',
        cc: null as unknown as undefined,
        bcc: null as unknown as undefined,
        subject: 'Hello',
        text: 'Body'
      })

      expect(result).toEqual({ sent: true })
      expect(listener).toHaveBeenCalledWith({
        to: ['user@example.com'],
        subject: 'Hello',
        text: 'Body'
      })
    })

    it('routes unexpected provider exceptions through cms-email:send', async () => {
      CmsEmail.init(async () => {
        throw new Error('SMTP connection refused')
      })

      await expect(CmsEmail.send({
        to: 'valid@example.com',
        subject: 'Subject',
        text: 'Body'
      })).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'send' } })
    })
  })
})
