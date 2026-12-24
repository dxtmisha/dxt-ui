import { nextTick, ref, useTemplateRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequest } from './useCmsPasswordResetFormRequest'
import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep,
  type CmsPasswordResetVerifyStepExpose
} from '../types/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetVerifyData
} from '../types/cmsPasswordResetTypes'

/** Default SMS verification code digit length / Длина цифрового SMS-кода подтверждения по умолчанию */
export const CMS_PASSWORD_RESET_SMS_CODE_LENGTH = 6

/** Return contract for `useCmsPasswordResetFormVerify` / Возвращаемый контракт `useCmsPasswordResetFormVerify` */
export interface UseCmsPasswordResetFormVerifyReturn {
  /** Template ref to the verify step subcomponent / Ссылка на подкомпонент шага проверки */
  passwordResetFormVerifyStepElement: TemplateRef<CmsPasswordResetVerifyStepExpose>
  /** Email reset token value / Значение токена сброса email */
  passwordResetFormToken: Ref<string>
  /** SMS verification code value / Значение SMS-кода подтверждения */
  passwordResetFormCode: Ref<string>
  /** Updates the email reset token value / Обновляет значение токена сброса email */
  updatePasswordResetFormToken(value: unknown): void
  /** Updates the SMS verification code value / Обновляет значение SMS-кода подтверждения */
  updatePasswordResetFormCode(value: unknown): void
  /** Clears token and SMS code inputs / Очищает поля токена и SMS-кода */
  clearPasswordResetVerifyFields(): void
  /** Validates and submits the verification step / Проверяет и отправляет шаг проверки */
  submitPasswordResetVerifyStep(): Promise<ApiData<CmsPasswordResetVerifyData> | undefined>
}

/** Internal provide/inject singleton for the `verify` step / Внутренний provide/inject-синглтон шага `verify` */
const useCmsPasswordResetFormVerifyItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormVerifyReturn => {
  const { verifyPasswordReset } = useCmsPasswordReset()
  const {
    passwordResetFormElement,
    passwordResetFormStep,
    passwordResetFormLoading,
    clearPasswordResetFormAlerts,
    setPasswordResetFormError
  } = useCmsPasswordResetForm()
  const { isPasswordResetFormEmailChannel } = useCmsPasswordResetFormChannel()
  const { resolvePhoneIdentifier } = useCmsPasswordResetFormRequest()

  /** Template ref to the verify step subcomponent / Ссылка на подкомпонент шага проверки */
  const passwordResetFormVerifyStepElement = useTemplateRef<CmsPasswordResetVerifyStepExpose>('verifyStepElement')

  /** Email reset token value / Значение токена сброса email */
  const passwordResetFormToken = ref('')
  /** SMS verification code value / Значение SMS-кода подтверждения */
  const passwordResetFormCode = ref('')

  /**
   * Validates and submits the token or SMS code verification step.
   *
   * Проверяет и отправляет шаг проверки токена или SMS-кода.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitPasswordResetVerifyStep = async (): Promise<ApiData<CmsPasswordResetVerifyData> | undefined> => {
    if (passwordResetFormLoading.value) {
      return undefined
    }

    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false

    if (isPasswordResetFormEmailChannel.value) {
      const normalizedToken = passwordResetFormToken.value.trim()

      if (!normalizedToken) {
        passwordResetFormVerifyStepElement.value?.focusToken()
        return undefined
      }

      if (!isFormValid) {
        return undefined
      }

      const response = await verifyPasswordReset({
        channel: CmsPasswordResetChannel.email,
        token: normalizedToken
      })

      if (response && isApiSuccess(response) && response.data?.valid) {
        clearPasswordResetFormAlerts()
        passwordResetFormStep.value = CmsPasswordResetFormStep.confirm
        return response
      }

      setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
      return response
    }

    const phone = resolvePhoneIdentifier()

    if (!phone) {
      passwordResetFormVerifyStepElement.value?.focusPhone()
      return undefined
    }

    const normalizedCode = passwordResetFormCode.value.trim()

    if (!normalizedCode || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
      passwordResetFormVerifyStepElement.value?.focusCode()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    const response = await verifyPasswordReset({
      channel: CmsPasswordResetChannel.sms,
      phone,
      code: normalizedCode
    })

    if (response && isApiSuccess(response) && response.data?.valid) {
      clearPasswordResetFormAlerts()
      passwordResetFormStep.value = CmsPasswordResetFormStep.confirm
      return response
    }

    setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
    return response
  }

  /**
   * Updates the email reset token value.
   *
   * Обновляет значение токена сброса email.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormToken = (value: unknown): void => {
    passwordResetFormToken.value = String(value ?? '')
  }

  /**
   * Updates the SMS verification code value and submits automatically once complete.
   *
   * Обновляет значение SMS-кода подтверждения и автоматически отправляет его при заполнении.
   * @param value Raw value from `input-code` update event / Исходное значение события обновления `input-code`
   */
  const updatePasswordResetFormCode = (value: unknown): void => {
    const code = String(value ?? '')

    if (code === passwordResetFormCode.value) {
      return
    }

    passwordResetFormCode.value = code

    if (
      passwordResetFormStep.value === CmsPasswordResetFormStep.verify
      && code.trim().length >= CMS_PASSWORD_RESET_SMS_CODE_LENGTH
      && resolvePhoneIdentifier()
    ) {
      // Waits for the inputs to sync their validity / Ждёт, пока поля обновят свою валидность
      void nextTick(() => submitPasswordResetVerifyStep())
    }
  }

  /**
   * Clears token and SMS code inputs.
   *
   * Очищает поля токена и SMS-кода.
   */
  const clearPasswordResetVerifyFields = (): void => {
    passwordResetFormToken.value = ''
    passwordResetFormCode.value = ''
  }

  return {
    passwordResetFormVerifyStepElement,
    passwordResetFormToken,
    passwordResetFormCode,
    updatePasswordResetFormToken,
    updatePasswordResetFormCode,
    clearPasswordResetVerifyFields,
    submitPasswordResetVerifyStep
  }
})

/**
 * Manages the `verify` step of `CmsPasswordResetForm` via `executeUseProvide`: token/code inputs,
 * OTP auto-submit, and verification request submission.
 *
 * Управляет шагом `verify` формы `CmsPasswordResetForm` через `executeUseProvide`: полями токена/кода,
 * автоотправкой OTP и отправкой запроса проверки.
 * @returns Verify step state and handlers / Состояние и обработчики шага проверки
 */
export const useCmsPasswordResetFormVerify = (): ReturnType<typeof useCmsPasswordResetFormVerifyItem> => useCmsPasswordResetFormVerifyItem()
