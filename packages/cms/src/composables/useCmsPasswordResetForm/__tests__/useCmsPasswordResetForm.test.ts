// @vitest-environment jsdom
import { createApp, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ComponentStorageOutletExpose } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

const mockRequestPasswordReset = vi.fn()
const mockVerifyPasswordReset = vi.fn()
const mockConfirmPasswordReset = vi.fn()
const mockPasswordResetLoading = ref(false)

vi.mock('../../useCmsPasswordReset', () => ({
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
import { useCmsPasswordResetFormElements } from '../useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormErrors } from '../useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormInputCode } from '../useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormInputEmail } from '../useCmsPasswordResetFormInputEmail'
import { useCmsPasswordResetFormInputPhone } from '../useCmsPasswordResetFormInputPhone'
import { useCmsPasswordResetFormInputToken } from '../useCmsPasswordResetFormInputToken'
import { useCmsPasswordResetFormStep } from '../useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormStepConfirm } from '../useCmsPasswordResetFormStepConfirm'
import { useCmsPasswordResetFormStepRequest } from '../useCmsPasswordResetFormStepRequest'
import { useCmsPasswordResetFormStepVerify } from '../useCmsPasswordResetFormStepVerify'
import { useCmsPasswordResetFormValues } from '../useCmsPasswordResetFormValues'

import { CmsGlobalKey } from '../../../types/cmsInitTypes'
import {
  CmsPasswordResetFormField,
  CmsPasswordResetFormStep,
  type CmsPasswordResetFormFieldInstance
} from '../../../types/user/cmsPasswordResetFormTypes'

const cleanups: Array<() => void> = []

function createFormScope() {
  let result!: {
    step: ReturnType<typeof useCmsPasswordResetFormStep>
    channel: ReturnType<typeof useCmsPasswordResetFormChannel>
    values: ReturnType<typeof useCmsPasswordResetFormValues>
    elements: ReturnType<typeof useCmsPasswordResetFormElements>
    errors: ReturnType<typeof useCmsPasswordResetFormErrors>
    stepRequest: ReturnType<typeof useCmsPasswordResetFormStepRequest>
    inputEmail: ReturnType<typeof useCmsPasswordResetFormInputEmail>
    inputPhone: ReturnType<typeof useCmsPasswordResetFormInputPhone>
    stepVerify: ReturnType<typeof useCmsPasswordResetFormStepVerify>
    inputToken: ReturnType<typeof useCmsPasswordResetFormInputToken>
    inputCode: ReturnType<typeof useCmsPasswordResetFormInputCode>
    stepConfirm: ReturnType<typeof useCmsPasswordResetFormStepConfirm>
  }

  const host = document.createElement('div')
  const app = createApp({
    setup() {
      useCmsPasswordResetForm()

      result = {
        step: useCmsPasswordResetFormStep(),
        channel: useCmsPasswordResetFormChannel(),
        values: useCmsPasswordResetFormValues(),
        elements: useCmsPasswordResetFormElements(),
        errors: useCmsPasswordResetFormErrors(),
        stepRequest: useCmsPasswordResetFormStepRequest(),
        inputEmail: useCmsPasswordResetFormInputEmail(),
        inputPhone: useCmsPasswordResetFormInputPhone(),
        stepVerify: useCmsPasswordResetFormStepVerify(),
        inputToken: useCmsPasswordResetFormInputToken(),
        inputCode: useCmsPasswordResetFormInputCode(),
        stepConfirm: useCmsPasswordResetFormStepConfirm()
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
    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail || name === CmsGlobalKey.passwordResetSms) {
        return true
      }

      return defaultValue as never
    })
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
    vi.restoreAllMocks()
  })

  it('switches channels safely, preserves contact inputs, and ignores invalid values', () => {
    const { channel, values } = createFormScope()

    values.updatePasswordResetFormEmail('admin@example.com')

    channel.updatePasswordResetFormChannel('sms')
    expect(channel.passwordResetFormChannel.value).toBe('sms')
    expect(values.passwordResetFormEmail.value).toBe('admin@example.com')

    channel.updatePasswordResetFormChannel(['email'])
    expect(channel.passwordResetFormChannel.value).toBe('email')

    channel.updatePasswordResetFormChannel('invalid-channel')
    expect(channel.passwordResetFormChannel.value).toBe('email')
  })

  it('prevents SMS verify submission with an incomplete OTP code', async () => {
    const { step, channel, values, stepVerify } = createFormScope()

    channel.updatePasswordResetFormChannel('sms')
    values.updatePasswordResetFormPhone('0901234567')
    values.updatePasswordResetFormPhoneE164('+84901234567')
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifyCode)
    values.updatePasswordResetFormCode('12345')

    const result = await stepVerify.submitPasswordResetFormStepVerify()
    expect(result).toBeUndefined()
    expect(mockVerifyPasswordReset).not.toHaveBeenCalled()
  })

  it('handles resend, field cleanup, and full reset', async () => {
    mockRequestPasswordReset.mockResolvedValue({
      status: 'success',
      accepted: true,
      channel: 'email',
      expiresInMs: 1_800_000,
      resendAfterMs: 45_000
    })

    const { step, values, stepRequest, stepVerify } = createFormScope()
    values.updatePasswordResetFormEmail('admin@example.com')
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifySent)

    await stepRequest.resendPasswordResetFormStepRequest()
    expect(mockRequestPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      identifier: 'admin@example.com'
    })
    expect(stepRequest.passwordResetFormStepRequestResendWait.value).toBe('00:45')

    values.updatePasswordResetFormToken('wrong-token')
    await stepVerify.submitPasswordResetFormStepVerify()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.verifySent)

    values.updatePasswordResetFormPassword('NewPassword!1')
    values.updatePasswordResetFormPasswordConfirm('NewPassword!1')
    values.clearPasswordResetFormPasswordValues()
    expect(values.passwordResetFormPassword.value).toBe('')
    expect(values.passwordResetFormPasswordConfirm.value).toBe('')

    values.updatePasswordResetFormToken('opaque-token')
    values.updatePasswordResetFormCode('123456')
    values.clearPasswordResetFormVerifyValues()
    expect(values.passwordResetFormToken.value).toBe('')
    expect(values.passwordResetFormCode.value).toBe('')
  })

  it('redirects resend to request step when identifier is missing and ignores submit while loading', async () => {
    const { step, values, stepRequest } = createFormScope()
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifySent)

    await stepRequest.resendPasswordResetFormStepRequest()
    expect(step.passwordResetFormStep.value).toBe('request')
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    values.updatePasswordResetFormEmail('admin@example.com')
    mockPasswordResetLoading.value = true
    const result = await stepRequest.resendPasswordResetFormStepRequest()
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

    const { step, values, errors, stepRequest, stepConfirm } = createFormScope()
    values.updatePasswordResetFormEmail('admin@example.com')
    await stepRequest.submitPasswordResetFormStepRequest()

    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_request')

    step.setPasswordResetFormStep(CmsPasswordResetFormStep.confirm)
    expect(errors.passwordResetFormError.value).toBeUndefined()

    values.updatePasswordResetFormToken('expired-token')
    values.updatePasswordResetFormPassword('ValidPassword!1')
    values.updatePasswordResetFormPasswordConfirm('ValidPassword!1')
    await stepConfirm.submitPasswordResetFormStepConfirm()

    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_confirm')
  })

  it('tracks retryAfterMs cooldown and clears request error when timer finishes', async () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] })
    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'error',
      code: 'rateLimited',
      message: 'Too many requests',
      retryAfterMs: 5_000
    })

    const { values, errors, stepRequest } = createFormScope()
    values.updatePasswordResetFormEmail('admin@example.com')
    await stepRequest.submitPasswordResetFormStepRequest()

    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_resend_locked')
    expect(stepRequest.passwordResetFormStepRequestResendWait.value).toBe('00:05')

    errors.clearPasswordResetFormError()
    await stepRequest.submitPasswordResetFormStepRequest()
    expect(mockRequestPasswordReset).toHaveBeenCalledTimes(1)
    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_resend_locked')

    vi.advanceTimersByTime(5_000)
    expect(stepRequest.passwordResetFormStepRequestResendWait.value).toBe('')
    expect(errors.passwordResetFormError.value).toBeUndefined()

    vi.useRealTimers()
  })

  it('validates email and phone components without unmount collisions', async () => {
    const { channel, values, elements, stepRequest } = createFormScope()
    const checkEmailValidity = vi.fn(() => false)
    const checkRequestPhoneValidity = vi.fn(() => false)
    const focusEmail = vi.fn()
    const focusRequestPhone = vi.fn()
    const focusVerifyPhone = vi.fn()

    const setEmail = elements.bindPasswordResetFormElement(CmsPasswordResetFormField.email)
    const setRequestPhone = elements.bindPasswordResetFormElement(CmsPasswordResetFormField.phone)
    const setVerifyPhone = elements.bindPasswordResetFormElement(CmsPasswordResetFormField.phone)

    setEmail({
      getElement: (() => ({
        checkValidity: checkEmailValidity,
        toFocus: focusEmail
      })) as ComponentStorageOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    })
    setRequestPhone({
      getElement: (() => ({
        checkValidity: checkRequestPhoneValidity,
        toFocus: focusRequestPhone
      })) as ComponentStorageOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    })

    values.updatePasswordResetFormEmail('invalid-email')
    await stepRequest.submitPasswordResetFormStepRequest()

    expect(checkEmailValidity).toHaveBeenCalledTimes(1)
    expect(focusEmail).toHaveBeenCalledTimes(1)
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    channel.updatePasswordResetFormChannel('sms')
    values.updatePasswordResetFormPhone('123')
    await stepRequest.submitPasswordResetFormStepRequest()

    expect(checkRequestPhoneValidity).toHaveBeenCalledTimes(1)
    expect(focusRequestPhone).toHaveBeenCalledTimes(1)
    expect(focusVerifyPhone).not.toHaveBeenCalled()
    expect(mockRequestPasswordReset).not.toHaveBeenCalled()

    // Mounting a new phone field and unmounting the old one keeps the new ref intact / Монтирование нового телефона и размонтирование старого сохраняет новую ссылку
    setVerifyPhone({
      getElement: (() => ({
        toFocus: focusVerifyPhone
      })) as ComponentStorageOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    })
    setRequestPhone(null)
    elements.focusPasswordResetFormElement(CmsPasswordResetFormField.phone)
    expect(focusVerifyPhone).toHaveBeenCalledTimes(1)
  })

  it('focuses empty channel input in email/phone submit and submits valid channel requests', async () => {
    const { channel, values, elements, errors, stepRequest, inputPhone } = createFormScope()
    const focusEmail = vi.fn()
    const focusPhone = vi.fn()

    const setEmail = elements.bindPasswordResetFormElement(CmsPasswordResetFormField.email)
    const setPhone = elements.bindPasswordResetFormElement(CmsPasswordResetFormField.phone)

    setEmail({
      getElement: (() => ({ toFocus: focusEmail })) as ComponentStorageOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    })
    setPhone({
      getElement: (() => ({ toFocus: focusPhone })) as ComponentStorageOutletExpose<CmsPasswordResetFormFieldInstance>['getElement']
    })

    await stepRequest.submitPasswordResetFormStepRequest()
    expect(focusEmail).toHaveBeenCalledTimes(1)
    expect(errors.passwordResetFormError.value).toBeUndefined()

    setEmail(null)
    await stepRequest.submitPasswordResetFormStepRequest()
    expect(focusEmail).toHaveBeenCalledTimes(1)

    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'error',
      code: 'requestFailed',
      message: 'Failed'
    })
    values.updatePasswordResetFormEmail('admin@example.com')
    await stepRequest.submitPasswordResetFormStepRequest()
    expect(mockRequestPasswordReset).toHaveBeenCalledWith({
      channel: 'email',
      identifier: 'admin@example.com'
    })
    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_request')

    channel.updatePasswordResetFormChannel('sms')
    await stepRequest.submitPasswordResetFormStepRequest()
    expect(focusPhone).toHaveBeenCalledTimes(1)

    mockRequestPasswordReset.mockResolvedValueOnce({
      status: 'success',
      accepted: true,
      channel: 'sms',
      expiresInMs: 600_000
    })
    values.updatePasswordResetFormPhoneE164('+84901234567')
    await inputPhone.submitPasswordResetFormInputPhone()
    expect(mockRequestPasswordReset).toHaveBeenLastCalledWith({
      channel: 'sms',
      identifier: '+84901234567'
    })
  })

  it('clears only the relevant form values on each step transition', () => {
    const { step, values } = createFormScope()

    values.updatePasswordResetFormEmail('admin@example.com')
    values.updatePasswordResetFormPhone('0901234567')
    values.updatePasswordResetFormPhoneE164('+84901234567')
    values.updatePasswordResetFormToken('stale-token')
    values.updatePasswordResetFormCode('000000')
    values.updatePasswordResetFormPassword('StalePass!1')
    values.updatePasswordResetFormPasswordConfirm('StalePass!1')

    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifySent)
    expect(values.passwordResetFormEmail.value).toBe('admin@example.com')
    expect(values.passwordResetFormPhone.value).toBe('0901234567')
    expect(values.resolvePasswordResetFormPhoneIdentifier()).toBe('+84901234567')
    expect(values.passwordResetFormToken.value).toBe('')
    expect(values.passwordResetFormCode.value).toBe('')
    expect(values.passwordResetFormPassword.value).toBe('')
    expect(values.passwordResetFormPasswordConfirm.value).toBe('')

    values.updatePasswordResetFormToken('valid-token')
    values.updatePasswordResetFormCode('123456')
    values.updatePasswordResetFormPassword('TempPass!1')
    values.updatePasswordResetFormPasswordConfirm('TempPass!1')

    step.setPasswordResetFormStep(CmsPasswordResetFormStep.confirm)
    expect(values.passwordResetFormToken.value).toBe('valid-token')
    expect(values.passwordResetFormCode.value).toBe('123456')
    expect(values.passwordResetFormPassword.value).toBe('')
    expect(values.passwordResetFormPasswordConfirm.value).toBe('')

    values.updatePasswordResetFormPassword('NewPass!1')
    values.updatePasswordResetFormPasswordConfirm('NewPass!1')

    step.setPasswordResetFormStep(CmsPasswordResetFormStep.success)
    expect(values.passwordResetFormEmail.value).toBe('')
    expect(values.passwordResetFormPhone.value).toBe('')
    expect(values.resolvePasswordResetFormPhoneIdentifier()).toBe('')
    expect(values.passwordResetFormToken.value).toBe('')
    expect(values.passwordResetFormCode.value).toBe('')
    expect(values.passwordResetFormPassword.value).toBe('')
    expect(values.passwordResetFormPasswordConfirm.value).toBe('')

    values.updatePasswordResetFormEmail('again@example.com')
    values.updatePasswordResetFormPhone('0901234567')
    values.updatePasswordResetFormToken('stale-token')
    values.updatePasswordResetFormPassword('StalePass!1')
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.request)
    expect(values.passwordResetFormEmail.value).toBe('again@example.com')
    expect(values.passwordResetFormPhone.value).toBe('0901234567')
    expect(values.passwordResetFormToken.value).toBe('')
    expect(values.passwordResetFormPassword.value).toBe('')
  })

  it('clears errors on channel switch, blocks channel switch while loading, and reports network undefined failures', async () => {
    const { channel, values, errors, step, stepRequest, stepVerify } = createFormScope()

    mockRequestPasswordReset.mockResolvedValueOnce(undefined)
    values.updatePasswordResetFormEmail('admin@example.com')
    await stepRequest.submitPasswordResetFormStepRequest()
    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_request')

    mockPasswordResetLoading.value = true
    channel.updatePasswordResetFormChannel('sms')
    expect(channel.passwordResetFormChannel.value).toBe('email')

    mockPasswordResetLoading.value = false
    channel.updatePasswordResetFormChannel('sms')
    expect(channel.passwordResetFormChannel.value).toBe('sms')
    expect(errors.passwordResetFormError.value).toBeUndefined()

    mockVerifyPasswordReset.mockResolvedValueOnce(undefined)
    channel.updatePasswordResetFormChannel('email')
    step.setPasswordResetFormStep(CmsPasswordResetFormStep.verifyCode)
    values.updatePasswordResetFormToken('network-error-token')
    await stepVerify.submitPasswordResetFormStepVerify()
    expect(errors.passwordResetFormError.value).toBe('cms-password_reset-error_verify')
  })

  it('navigates cleanly across verifySent and verifyCode branches and returns to request on prev', () => {
    const { step } = createFormScope()

    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.request)
    expect(step.isPasswordResetFormStepVerify.value).toBe(false)

    step.nextPasswordResetFormStep()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.verifySent)
    expect(step.isPasswordResetFormStepVerify.value).toBe(true)

    step.nextPasswordResetFormStep()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.confirm)

    step.prevPasswordResetFormStep()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.request)

    step.openPasswordResetFormStepVerifyCode()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.verifyCode)
    expect(step.isPasswordResetFormStepVerify.value).toBe(true)

    step.nextPasswordResetFormStep()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.confirm)

    step.prevPasswordResetFormStep()
    expect(step.passwordResetFormStep.value).toBe(CmsPasswordResetFormStep.request)
  })

  it('respects GlobalServer channel settings (email-only default, sms-only, and disabled)', () => {
    vi.spyOn(GlobalServer, 'get').mockImplementation((_name: string, defaultValue?: unknown) => defaultValue as never)

    const defaultScope = createFormScope()
    expect(defaultScope.channel.passwordResetFormChannel.value).toBe('email')
    expect(defaultScope.channel.passwordResetFormChannelList).toEqual(['email'])
    expect(defaultScope.channel.isPasswordResetFormChannelAvailable).toBe(true)
    expect(defaultScope.channel.isPasswordResetFormChannelMultiple).toBe(false)
    defaultScope.channel.updatePasswordResetFormChannel('sms')
    expect(defaultScope.channel.passwordResetFormChannel.value).toBe('email')

    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail) {
        return false
      }
      if (name === CmsGlobalKey.passwordResetSms) {
        return true
      }

      return defaultValue as never
    })

    const smsOnlyScope = createFormScope()
    expect(smsOnlyScope.channel.passwordResetFormChannel.value).toBe('sms')
    expect(smsOnlyScope.channel.passwordResetFormChannelList).toEqual(['sms'])
    expect(smsOnlyScope.channel.isPasswordResetFormChannelAvailable).toBe(true)
    expect(smsOnlyScope.channel.isPasswordResetFormChannelMultiple).toBe(false)
    smsOnlyScope.channel.updatePasswordResetFormChannel('email')
    expect(smsOnlyScope.channel.passwordResetFormChannel.value).toBe('sms')

    vi.spyOn(GlobalServer, 'get').mockImplementation((name: string, defaultValue?: unknown) => {
      if (name === CmsGlobalKey.passwordResetEmail || name === CmsGlobalKey.passwordResetSms) {
        return false
      }

      return defaultValue as never
    })

    const disabledScope = createFormScope()
    expect(disabledScope.channel.passwordResetFormChannelList).toEqual([])
    expect(disabledScope.channel.isPasswordResetFormChannelAvailable).toBe(false)
    expect(disabledScope.channel.isPasswordResetFormChannelMultiple).toBe(false)
  })
})
