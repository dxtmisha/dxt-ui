import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { CmsEmail } from '../../CmsEmail'
import { CmsSms } from '../../CmsSms'
import { CmsEmailAbstract } from '../CmsEmailAbstract'
import { CmsNotificationAbstract } from '../CmsNotificationAbstract'
import { CmsSmsAbstract } from '../CmsSmsAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import type {
  CmsEmailNormalizedMessage,
  CmsNotificationResult,
  CmsSmsNormalizedMessage
} from '../../../types/cmsNotificationTypes'

class MockEmailProvider extends CmsEmailAbstract {
  public readonly deliver = vi.fn(async (_message: CmsEmailNormalizedMessage): Promise<CmsNotificationResult> => ({
    sent: true,
    id: 'email-adapter-1',
    provider: 'mock-email-adapter'
  }))

  protected override sendRaw(message: CmsEmailNormalizedMessage): Promise<CmsNotificationResult> {
    return this.deliver(message)
  }
}

class MockSmsProvider extends CmsSmsAbstract {
  public readonly deliver = vi.fn(async (_message: CmsSmsNormalizedMessage): Promise<CmsNotificationResult> => ({
    sent: true,
    id: 'sms-adapter-1',
    provider: 'mock-sms-adapter'
  }))

  protected override sendRaw(message: CmsSmsNormalizedMessage): Promise<CmsNotificationResult> {
    return this.deliver(message)
  }
}

describe('CmsNotificationAbstract', () => {
  beforeAll(() => {
    registerCmsErrorCauses()
  })

  afterEach(() => {
    CmsEmail.reset()
    CmsSms.reset()
    vi.restoreAllMocks()
  })

  it('provides a shared CmsNotificationAbstract API across email and SMS adapters with toInitOptions()', async () => {
    const emailProvider = new MockEmailProvider({
      prefix: 'notifications',
      defaultFrom: 'System@Example.com'
    })
    const smsProvider = new MockSmsProvider({
      prefix: 'notifications',
      defaultFrom: 'DXT-AUTH'
    })

    expect(emailProvider).toBeInstanceOf(CmsNotificationAbstract)
    expect(smsProvider).toBeInstanceOf(CmsNotificationAbstract)

    const emailInit = emailProvider.toInitOptions()
    const smsInit = smsProvider.toInitOptions()

    CmsEmail.init(emailInit.send, emailInit.defaultFrom)
    CmsSms.init(smsInit.send, smsInit.defaultFrom)

    const emailResult = await CmsEmail.send({
      to: 'User@Example.com',
      subject: 'Welcome',
      html: '<h1>Hello</h1>'
    })
    const smsResult = await CmsSms.send({
      to: '+84 90 111 2222',
      text: 'Code 999888'
    })

    expect(emailResult).toEqual({
      sent: true,
      id: 'email-adapter-1',
      provider: 'mock-email-adapter'
    })
    expect(smsResult).toEqual({
      sent: true,
      id: 'sms-adapter-1',
      provider: 'mock-sms-adapter'
    })
    expect(emailProvider.deliver).toHaveBeenCalledWith({
      to: ['user@example.com'],
      from: 'system@example.com',
      subject: 'Welcome',
      html: '<h1>Hello</h1>'
    })
    expect(smsProvider.deliver).toHaveBeenCalledWith({
      to: ['84901112222'],
      from: 'DXT-AUTH',
      text: 'Code 999888'
    })
  })

  it('rejects non-object message payloads with invalidMessage', async () => {
    const emailProvider = new MockEmailProvider()

    await expect(
      emailProvider.send(null as unknown as Parameters<typeof emailProvider.send>[0])
    ).rejects.toMatchObject({ causeItem: { group: 'cms-email', code: 'invalidMessage' } })
  })

  it('delegates directly to provider instances passed to init() with a single normalization pass', async () => {
    const emailProvider = new MockEmailProvider({ defaultFrom: 'System@Example.com' })
    const smsProvider = new MockSmsProvider({ defaultFrom: 'DXT-AUTH' })
    const emailNormalizeSpy = vi.spyOn(emailProvider as unknown as { normalizeMessage: (...args: unknown[]) => unknown }, 'normalizeMessage')
    const smsNormalizeSpy = vi.spyOn(smsProvider as unknown as { normalizeMessage: (...args: unknown[]) => unknown }, 'normalizeMessage')

    CmsEmail.init(emailProvider)
    CmsSms.init(smsProvider)

    await CmsEmail.send({
      to: 'User@Example.com',
      subject: 'Single pass',
      text: 'Hello'
    })
    await CmsSms.send({
      to: '+84 90 111 2222',
      text: 'Single pass'
    })

    expect(emailNormalizeSpy).toHaveBeenCalledTimes(1)
    expect(smsNormalizeSpy).toHaveBeenCalledTimes(1)
    expect(emailProvider.deliver).toHaveBeenCalledTimes(1)
    expect(smsProvider.deliver).toHaveBeenCalledTimes(1)
  })
})
