import { nextTick, ref, useTemplateRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequestPhone } from './useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep,
  type CmsPasswordResetFormVerifyExpose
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
  passwordResetFormVerifyStepElement: TemplateRef<CmsPasswordResetFormVerifyExpose>
  /** Email reset token value / Значение токена сброса email */
  passwordResetFormToken: Ref<string>
  /** SMS verification code value / Значение SMS-кода подтверждения */
  passwordResetFormCode: Ref<string>
  /** Whether the verify step currently displays an error / Отображается ли ошибка шага проверки */
  passwordResetFormVerifyError: Ref<boolean>
  /** Translation key of the active verify step error / Ключ перевода ошибки шага проверки */
  passwordResetFormVerifyErrorKey: Ref<CmsPasswordResetFormErrorKey>
  /** Sets the verify step error / Устанавливает ошибку шага проверки */
  setPasswordResetVerifyError(errorKey: CmsPasswordResetFormErrorKey): void
  /** Clears the verify step error / Сбрасывает ошибку шага проверки */
  clearPasswordResetVerifyError(): void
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
    passwordResetFormLoading
  } = useCmsPasswordResetForm()
  const {
    passwordResetFormStep,
    nextPasswordResetFormStep
  } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const { resolvePhoneIdentifier } = useCmsPasswordResetFormRequestPhone()

  /** Whether the verify step error is visible / Отображается ли ошибка шага проверки */
  const error = ref(false)
  /** Translation key of the active verify step error / Ключ перевода ошибки шага проверки */
  const errorKey = ref<CmsPasswordResetFormErrorKey>(CmsPasswordResetFormErrorKey.verify)

  /**
   * Sets the verify step error state and translation key.
   *
   * Устанавливает ошибку и ключ перевода для шага проверки.
   * @param nextErrorKey Error translation key / Ключ перевода ошибки
   */
  const setError = (nextErrorKey: CmsPasswordResetFormErrorKey): void => {
    errorKey.value = nextErrorKey
    error.value = true
  }

  /**
   * Clears the verify step error banner.
   *
   * Сбрасывает баннер ошибки шага проверки.
   */
  const clearError = (): void => {
    error.value = false
  }

  /** Template ref to the verify step subcomponent / Ссылка на подкомпонент шага проверки */
  const stepElement = useTemplateRef<CmsPasswordResetFormVerifyExpose>('verifyStepElement')

  /** Email reset token value / Значение токена сброса email */
  const token = ref('')
  /** SMS verification code value / Значение SMS-кода подтверждения */
  const code = ref('')

  /**
   * Validates and submits the token or SMS code verification step.
   *
   * Проверяет и отправляет шаг проверки токена или SMS-кода.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitStep = async (): Promise<ApiData<CmsPasswordResetVerifyData> | undefined> => {
    if (passwordResetFormLoading.value) {
      return undefined
    }

    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false

    if (passwordResetFormChannel.value === CmsPasswordResetChannel.email) {
      const normalizedToken = token.value.trim()

      if (!normalizedToken) {
        stepElement.value?.focusToken()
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
        clearError()
        nextPasswordResetFormStep()
        return response
      }

      setError(CmsPasswordResetFormErrorKey.verify)
      return response
    }

    const phone = resolvePhoneIdentifier()

    if (!phone) {
      stepElement.value?.focusPhone()
      return undefined
    }

    const normalizedCode = code.value.trim()

    if (!normalizedCode || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
      stepElement.value?.focusCode()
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
      clearError()
      nextPasswordResetFormStep()
      return response
    }

    setError(CmsPasswordResetFormErrorKey.verify)
    return response
  }

  /**
   * Updates the email reset token value.
   *
   * Обновляет значение токена сброса email.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updateToken = (value: unknown): void => {
    token.value = String(value ?? '')
  }

  /**
   * Updates the SMS verification code value and submits automatically once complete.
   *
   * Обновляет значение SMS-кода подтверждения и автоматически отправляет его при заполнении.
   * @param value Raw value from `input-code` update event / Исходное значение события обновления `input-code`
   */
  const updateCode = (value: unknown): void => {
    const nextCode = String(value ?? '')

    if (nextCode === code.value) {
      return
    }

    code.value = nextCode

    if (
      passwordResetFormStep.value === CmsPasswordResetFormStep.verify
      && nextCode.trim().length >= CMS_PASSWORD_RESET_SMS_CODE_LENGTH
      && resolvePhoneIdentifier()
    ) {
      // Waits for the inputs to sync their validity / Ждёт, пока поля обновят свою валидность
      void nextTick(() => submitStep())
    }
  }

  /**
   * Clears token and SMS code inputs.
   *
   * Очищает поля токена и SMS-кода.
   */
  const clearFields = (): void => {
    token.value = ''
    code.value = ''
  }

  return {
    passwordResetFormVerifyStepElement: stepElement,
    passwordResetFormToken: token,
    passwordResetFormCode: code,
    passwordResetFormVerifyError: error,
    passwordResetFormVerifyErrorKey: errorKey,
    setPasswordResetVerifyError: setError,
    clearPasswordResetVerifyError: clearError,
    updatePasswordResetFormToken: updateToken,
    updatePasswordResetFormCode: updateCode,
    clearPasswordResetVerifyFields: clearFields,
    submitPasswordResetVerifyStep: submitStep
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
