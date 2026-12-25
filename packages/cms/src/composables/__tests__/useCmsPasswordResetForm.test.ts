// @vitest-environment jsdom
import { createApp, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mockRequestPasswordReset = vi.fn()
const mockVerifyPasswordReset = vi.fn()
const mockConfirmPasswordReset = vi.fn()
const mockPasswordResetLoading = ref(false)

vi.mock('../useCmsPasswordReset', () => ({
  useCmsPasswordReset: () => ({
    passwordResetLoading: mockPasswordResetLoading,
    passwordResetRequestLoading: mockPasswordResetLoading,
    passwordResetVerifyLoading: mockPasswordResetLoading,
    passwordResetConfirmLoading: mockPasswordResetLoading,
    requestPasswordReset: mockRequestPasswordReset,
    verifyPasswordReset: mockVerifyPasswordReset,
    confirmPasswordReset: mockConfirmPasswordReset
  })
}))

import { useCmsPasswordResetForm } from '../useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from '../useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormConfirm } from '../useCmsPasswordResetFormConfirm'
import { useCmsPasswordResetFormRequest } from '../useCmsPasswordResetFormRequest'
import { useCmsPasswordResetFormRequestEmail } from '../useCmsPasswordResetFormRequestEmail'
import { useCmsPasswordResetFormRequestPhone } from '../useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormStep } from '../useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormVerify } from '../useCmsPasswordResetFormVerify'
import { CmsPasswordResetFormStep, type CmsPasswordResetFormFieldInstance } from '../../types/cmsPasswordResetFormTypes'
import type { CmsComponentOutletExpose } from '../../types/cmsComponentOutletTypes'

const cleanups: Array<() => void> = []

function createFormScope() {
  let result!: {
    form: ReturnType<typeof useCmsPasswordResetForm>
    step: ReturnType<typeof useCmsPasswordResetFormStep>
    channel: ReturnType<typeof useCmsPasswordResetFormChannel>
    request: ReturnType<typeof useCmsPasswordResetFormRequest>
    email: ReturnType<typeof useCmsPasswordResetFormRequestEmail>
    phone: ReturnType<typeof useCmsPasswordResetFormRequestPhone>
    verify: ReturnType<typeof useCmsPasswordResetFormVerify>
    confirm: ReturnType<typeof useCmsPasswordResetFormConfirm>
  }

  const host = document.createElement('div')
  const app = createApp({
    setup() {
      result = {
        form: useCmsPasswordResetForm(),
        step: useCmsPasswordResetFormStep(),
        channel: useCmsPasswordResetFormChannel(),
        request: useCmsPasswordResetFormRequest(),
        email: useCmsPasswordResetFormRequestEmail(),
        phone: useCmsPasswordResetFormRequestPhone(),
        verify: useCmsPasswordResetFormVerify(),
        confirm: useCmsPasswordResetFormConfirm()
      }
      return () => null
    }
  })

  app.mount(host)
  cleanups.push(() => app.unmount())
  return result
}

describe('useCmsPasswordResetForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockPasswordResetLoading.value = false
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('switches channels safely, preserves contact inputs, and ignores invalid values', () => {
    const { channel, request, email } = createFormScope()

    email.updatePasswordResetFormEmail('admin@example.com')

    channel.updatePasswordResetFormChannel('sms')
    expect(channel.passwordResetFormChannel.value).toBe('sms')
    expect(email.passwordResetFormEmail.value).toBe('admin@example.com')
    expect(request.passwordResetFormRequestSent.value).toBe(false)

    channel.updatePasswordResetFormChannel(['email'])
    expect(channel.passwordResetFormChannel.value).toBe('email')

    channel.updatePasswordResetFormChannel('invalid-channel')
    expect(channel.passwordResetFormChannel.value).toBe('email')
  })

  it('prevents SMS verify submission with an incomplete OTP code', async () => {
    const { step, channel, phone, verify } = createFormScope()

    channel.updatePasswordResetFormChannel('sms')
    phone.updatePasswordResetFormPhone('0901234567')
    phone.updatePasswordResetFormPhoneE164('+84901234567')
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verify)
    verify.updatePasswordResetFormCode('12345')

    const result = await verify.submitPasswordResetVerifyStep()
    expect(result).toBeUndefined()
    expect(mockVerifyPasswordReset).not.toHaveBeenCalled()
  })

  it('handles resend, field cleanup, and full reset', async () => {
    mockRequestPasswordReset.mockResolvedValue({
      status: 'success',
      data: { accepted: true, channel: 'email', expiresInMs: 1_800_000 }
    })

    const { step, request, email, verify, confirm } = createFormScope()
    email.updatePasswordResetFormEmail('admin@example.com')
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verify)

    await request.resendPasswordResetForm()
    expect(mockRequestPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      identifier: 'admin@example.com'
    })
    expect(request.passwordResetFormRequestSent.value).toBe(true)

    verify.updatePasswordResetFormToken('wrong-token')
    await verify.submitPasswordResetVerifyStep()
    expect(request.passwordResetFormRequestSent.value).toBe(true)

    confirm.updatePasswordResetFormPassword('NewPassword!1')
    confirm.updatePasswordResetFormPasswordConfirm('NewPassword!1')
    confirm.clearPasswordResetPasswords()
    expect(confirm.passwordResetFormPassword.value).toBe('')
    expect(confirm.passwordResetFormPasswordConfirm.value).toBe('')

    verify.updatePasswordResetFormToken('opaque-token')
    verify.updatePasswordResetFormCode('123456')
    verify.clearPasswordResetVerifyFields()
    expect(verify.passwordResetFormToken.value).toBe('')
    expect(verify.passwordResetFormCode.value).toBe('')
  })

  it('redirects resend to request step when identifier is missing and ignores submit while loading', async () => {
    const { step, request, email } = createFormScope()
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verify)

    await request.resendPasswordResetForm()
    expect(step.passwordResetFormStep.value).toBe('request')
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    email.updatePasswordResetFormEmail('admin@example.com')
    mockPasswordResetLoading.value = true
    const result = await request.resendPasswordResetForm()
    expect(result).toBeUndefined()
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()
  })

  it('handles failed request and confirm API responses with matching error keys', async () => {
    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'error',
      code: 'rateLimited',
      message: 'Too many requests'
    })
    mockConfirmPasswordReset.mockResolvedValueOnce({
      status: 'error',
      code: 'invalidResetToken',
      message: 'Expired token'
    })

    const { step, request, email, verify, confirm } = createFormScope()
    email.updatePasswordResetFormEmail('admin@example.com')
    await request.submitPasswordResetRequestStep()

    expect(request.passwordResetFormRequestError.value).toBe(true)

    step.setPasswordResetFormStep(CmsPasswordResetFormStep.confirm)
    verify.updatePasswordResetFormToken('expired-token')
    confirm.updatePasswordResetFormPassword('ValidPassword!1')
    confirm.updatePasswordResetFormPasswordConfirm('ValidPassword!1')
    await confirm.submitPasswordResetConfirmStep()

    expect(confirm.passwordResetFormConfirmError.value).toBe(true)
    expect(confirm.passwordResetFormConfirmErrorKey.value).toBe('cms-password_reset-error_confirm')
  })

  it('tracks retryAfterMs cooldown and clears request error when timer finishes', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] })
    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'error',
      code: 'rateLimited',
      message: 'Too many requests',
      retryAfterMs: 5_000
    })

    const { request, email } = createFormScope()
    email.updatePasswordResetFormEmail('admin@example.com')
    await request.submitPasswordResetRequestStep()

    expect(request.passwordResetFormRequestError.value).toBe(true)
    expect(request.passwordResetFormResendWait.value).toBe('00:05')

    vi.advanceTimersByTime(5_000)
    expect(request.passwordResetFormResendWait.value).toBe('')
    expect(request.passwordResetFormRequestError.value).toBe(false)

    vi.useRealTimers()
  })

  it('validates email and phone components directly instead of checking the form', async () => {
    const { channel, request, email, phone } = createFormScope()
    const checkEmailValidity = vi.fn(() => false)
    const checkPhoneValidity = vi.fn(() => false)

    email.passwordResetFormEmailElement.value = {
      getElement: (() => ({ checkValidity: checkEmailValidity })) as CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    }
    phone.passwordResetFormPhoneElement.value = {
      getElement: (() => ({ checkValidity: checkPhoneValidity })) as CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    }

    email.updatePasswordResetFormEmail('invalid-email')
    expect(email.checkPasswordResetFormEmailValidity()).toBe(false)
    await request.submitPasswordResetRequestStep()

    expect(checkEmailValidity).toHaveBeenCalledTimes(2)
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    channel.updatePasswordResetFormChannel('sms')
    phone.updatePasswordResetFormPhone('123')
    expect(phone.checkPasswordResetFormPhoneValidity()).toBe(false)
    await request.submitPasswordResetRequestStep()

    expect(checkPhoneValidity).toHaveBeenCalledTimes(2)
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()
  })
})
