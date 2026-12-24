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
import { useCmsPasswordResetFormVerify } from '../useCmsPasswordResetFormVerify'
import { CmsPasswordResetFormStep } from '../../types/cmsPasswordResetFormTypes'

const cleanups: Array<() => void> = []

function createFormScope() {
  let result!: {
    form: ReturnType<typeof useCmsPasswordResetForm>
    channel: ReturnType<typeof useCmsPasswordResetFormChannel>
    request: ReturnType<typeof useCmsPasswordResetFormRequest>
    verify: ReturnType<typeof useCmsPasswordResetFormVerify>
    confirm: ReturnType<typeof useCmsPasswordResetFormConfirm>
  }

  const host = document.createElement('div')
  const app = createApp({
    setup() {
      result = {
        form: useCmsPasswordResetForm(),
        channel: useCmsPasswordResetFormChannel(),
        request: useCmsPasswordResetFormRequest(),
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
    const { form, channel, request } = createFormScope()

    request.updatePasswordResetFormEmail('admin@example.com')
    form.passwordResetFormError.value = true

    channel.updatePasswordResetFormChannel('sms')
    expect(channel.passwordResetFormChannel.value).toBe('sms')
    expect(channel.isPasswordResetFormSmsChannel.value).toBe(true)
    expect(request.passwordResetFormEmail.value).toBe('admin@example.com')
    expect(form.passwordResetFormError.value).toBe(false)
    expect(request.passwordResetFormRequestSent.value).toBe(false)

    channel.updatePasswordResetFormChannel(['email'])
    expect(channel.passwordResetFormChannel.value).toBe('email')

    channel.updatePasswordResetFormChannel('invalid-channel')
    expect(channel.passwordResetFormChannel.value).toBe('email')

    mockPasswordResetLoading.value = true
    channel.updatePasswordResetFormChannel('sms')
    expect(channel.passwordResetFormChannel.value).toBe('email')
  })

  it('prevents SMS verify submission with an incomplete OTP code', async () => {
    const { form, channel, request, verify } = createFormScope()

    channel.updatePasswordResetFormChannel('sms')
    request.updatePasswordResetFormPhone('0901234567')
    request.updatePasswordResetFormPhoneE164('+84901234567')
    form.openPasswordResetFormVerify()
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

    const { form, request, verify, confirm } = createFormScope()
    request.updatePasswordResetFormEmail('admin@example.com')
    form.openPasswordResetFormVerify()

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
    const { form, request } = createFormScope()
    form.openPasswordResetFormVerify()

    await request.resendPasswordResetForm()
    expect(form.passwordResetFormStep.value).toBe('request')
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    request.updatePasswordResetFormEmail('admin@example.com')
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

    const { form, request, verify, confirm } = createFormScope()
    request.updatePasswordResetFormEmail('admin@example.com')
    await request.submitPasswordResetRequestStep()

    expect(form.passwordResetFormError.value).toBe(true)
    expect(form.passwordResetFormErrorKey.value).toBe('cms-password_reset-error_request')

    form.passwordResetFormStep.value = CmsPasswordResetFormStep.confirm
    verify.updatePasswordResetFormToken('expired-token')
    confirm.updatePasswordResetFormPassword('ValidPassword!1')
    confirm.updatePasswordResetFormPasswordConfirm('ValidPassword!1')
    await confirm.submitPasswordResetConfirmStep()

    expect(form.passwordResetFormError.value).toBe(true)
    expect(form.passwordResetFormErrorKey.value).toBe('cms-password_reset-error_confirm')
  })
})
