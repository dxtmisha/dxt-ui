import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'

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
import { CmsPasswordResetFormStep } from '../../types/cmsPasswordResetFormTypes'

describe('useCmsPasswordResetForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockPasswordResetLoading.value = false
  })

  it('switches channels safely, preserves contact inputs, and ignores invalid values', () => {
    const form = useCmsPasswordResetForm()

    form.updatePasswordResetFormEmail('admin@example.com')
    form.passwordResetFormError.value = true

    form.updatePasswordResetFormChannel('sms')
    expect(form.passwordResetFormChannel.value).toBe('sms')
    expect(form.isPasswordResetFormSmsChannel.value).toBe(true)
    expect(form.passwordResetFormEmail.value).toBe('admin@example.com')
    expect(form.passwordResetFormError.value).toBe(false)
    expect(form.passwordResetFormRequestSent.value).toBe(false)

    form.updatePasswordResetFormChannel(['email'])
    expect(form.passwordResetFormChannel.value).toBe('email')

    form.updatePasswordResetFormChannel('invalid-channel')
    expect(form.passwordResetFormChannel.value).toBe('email')

    mockPasswordResetLoading.value = true
    form.updatePasswordResetFormChannel('sms')
    expect(form.passwordResetFormChannel.value).toBe('email')
  })

  it('prevents SMS verify submission with an incomplete OTP code', async () => {
    const form = useCmsPasswordResetForm()

    form.updatePasswordResetFormChannel('sms')
    form.updatePasswordResetFormPhone('0901234567')
    form.updatePasswordResetFormPhoneE164('+84901234567')
    form.openPasswordResetFormVerify()
    form.updatePasswordResetFormCode('12345')

    const result = await form.submitPasswordResetForm()
    expect(result).toBeUndefined()
    expect(mockVerifyPasswordReset).not.toHaveBeenCalled()
  })

  it('handles resend, back navigation, password cleanup, and full reset', async () => {
    mockRequestPasswordReset.mockResolvedValue({
      status: 'success',
      data: { accepted: true, channel: 'email', expiresInMs: 1_800_000 }
    })

    const form = useCmsPasswordResetForm()
    form.updatePasswordResetFormEmail('admin@example.com')
    form.openPasswordResetFormVerify()

    await form.resendPasswordResetForm()
    expect(mockRequestPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      identifier: 'admin@example.com'
    })
    expect(form.passwordResetFormRequestSent.value).toBe(true)

    // The notice stays while the token is being verified / Уведомление остаётся во время проверки токена
    form.updatePasswordResetFormToken('wrong-token')
    await form.submitPasswordResetForm()
    expect(form.passwordResetFormRequestSent.value).toBe(true)

    form.passwordResetFormStep.value = CmsPasswordResetFormStep.confirm
    form.updatePasswordResetFormPassword('NewPassword!1')
    form.updatePasswordResetFormPasswordConfirm('NewPassword!1')
    form.goBackPasswordResetForm()

    expect(form.passwordResetFormStep.value).toBe('verify')
    expect(form.passwordResetFormPassword.value).toBe('')
    expect(form.passwordResetFormPasswordConfirm.value).toBe('')

    form.updatePasswordResetFormToken('opaque-token')
    form.updatePasswordResetFormCode('123456')
    form.resetPasswordResetForm()

    expect(form.passwordResetFormStep.value).toBe('request')
    expect(form.passwordResetFormToken.value).toBe('')
    expect(form.passwordResetFormCode.value).toBe('')
  })

  it('redirects resend to request step when identifier is missing and ignores submit while loading', async () => {
    const form = useCmsPasswordResetForm()
    form.openPasswordResetFormVerify()

    await form.resendPasswordResetForm()
    expect(form.passwordResetFormStep.value).toBe('request')
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    form.updatePasswordResetFormEmail('admin@example.com')
    mockPasswordResetLoading.value = true
    const result = await form.submitPasswordResetForm()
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

    const form = useCmsPasswordResetForm()
    form.updatePasswordResetFormEmail('admin@example.com')
    await form.submitPasswordResetForm()

    expect(form.passwordResetFormError.value).toBe(true)
    expect(form.passwordResetFormErrorKey.value).toBe('cms-password_reset-error_request')

    form.passwordResetFormStep.value = CmsPasswordResetFormStep.confirm
    form.updatePasswordResetFormToken('expired-token')
    form.updatePasswordResetFormPassword('ValidPassword!1')
    form.updatePasswordResetFormPasswordConfirm('ValidPassword!1')
    await form.submitPasswordResetForm()

    expect(form.passwordResetFormError.value).toBe(true)
    expect(form.passwordResetFormErrorKey.value).toBe('cms-password_reset-error_confirm')
  })
})
