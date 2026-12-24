import { ref, useTemplateRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequestPhone } from './useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import {
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
  useCmsPasswordResetFormVerify
} from './useCmsPasswordResetFormVerify'
import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep,
  type CmsPasswordResetFormConfirmExpose
} from '../types/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetConfirmData
} from '../types/cmsPasswordResetTypes'

/** Default minimum length for the new password / Минимальная длина нового пароля по умолчанию */
export const CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH = 8

/** Return contract for `useCmsPasswordResetFormConfirm` / Возвращаемый контракт `useCmsPasswordResetFormConfirm` */
export interface UseCmsPasswordResetFormConfirmReturn {
  /** Template ref to the confirm step subcomponent / Ссылка на подкомпонент шага подтверждения */
  passwordResetFormConfirmStepElement: TemplateRef<CmsPasswordResetFormConfirmExpose>
  /** New password input value / Значение поля нового пароля */
  passwordResetFormPassword: Ref<string>
  /** New password confirmation value / Значение поля подтверждения нового пароля */
  passwordResetFormPasswordConfirm: Ref<string>
  /** Whether the confirm step currently displays an error / Отображается ли ошибка шага подтверждения */
  passwordResetFormConfirmError: Ref<boolean>
  /** Translation key of the active confirm step error / Ключ перевода ошибки шага подтверждения */
  passwordResetFormConfirmErrorKey: Ref<CmsPasswordResetFormErrorKey>
  /** Clears the confirm step error / Сбрасывает ошибку шага подтверждения */
  clearPasswordResetConfirmError(): void
  /** Updates the new password input value / Обновляет значение поля нового пароля */
  updatePasswordResetFormPassword(value: unknown): void
  /** Updates the confirm password input value / Обновляет значение поля подтверждения нового пароля */
  updatePasswordResetFormPasswordConfirm(value: unknown): void
  /** Clears password inputs / Очищает поля пароля */
  clearPasswordResetPasswords(): void
  /** Validates and submits the confirmation step / Проверяет и отправляет шаг подтверждения */
  submitPasswordResetConfirmStep(): Promise<ApiData<CmsPasswordResetConfirmData> | undefined>
}

/** Internal provide/inject singleton for the `confirm` step / Внутренний provide/inject-синглтон шага `confirm` */
const useCmsPasswordResetFormConfirmItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormConfirmReturn => {
  const { confirmPasswordReset } = useCmsPasswordReset()
  const { passwordResetFormElement } = useCmsPasswordResetForm()
  const {
    nextPasswordResetFormStep,
    setPasswordResetFormStep
  } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const { resolvePhoneIdentifier } = useCmsPasswordResetFormRequestPhone()
  const {
    passwordResetFormToken,
    passwordResetFormCode,
    setPasswordResetVerifyError,
    clearPasswordResetVerifyFields
  } = useCmsPasswordResetFormVerify()

  /** Whether the confirm step error is visible / Отображается ли ошибка шага подтверждения */
  const error = ref(false)
  /** Translation key of the active confirm step error / Ключ перевода ошибки шага подтверждения */
  const errorKey = ref<CmsPasswordResetFormErrorKey>(CmsPasswordResetFormErrorKey.confirm)

  /**
   * Sets the confirm step error state and translation key.
   *
   * Устанавливает ошибку и ключ перевода для шага подтверждения.
   * @param nextErrorKey Error translation key / Ключ перевода ошибки
   */
  const setError = (nextErrorKey: CmsPasswordResetFormErrorKey): void => {
    errorKey.value = nextErrorKey
    error.value = true
  }

  /**
   * Clears the confirm step error banner.
   *
   * Сбрасывает баннер ошибки шага подтверждения.
   */
  const clearError = (): void => {
    error.value = false
  }

  /** Template ref to the confirm step subcomponent / Ссылка на подкомпонент шага подтверждения */
  const stepElement = useTemplateRef<CmsPasswordResetFormConfirmExpose>('confirmStepElement')

  /** New password input value / Значение нового пароля */
  const password = ref('')
  /** New password confirmation value / Значение подтверждения нового пароля */
  const passwordConfirm = ref('')

  /**
   * Updates the new password input value.
   *
   * Обновляет значение поля нового пароля.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePassword = (value: unknown): void => {
    password.value = String(value ?? '')
  }

  /**
   * Updates the confirm password input value.
   *
   * Обновляет значение поля подтверждения нового пароля.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordConfirm = (value: unknown): void => {
    passwordConfirm.value = String(value ?? '')
  }

  /**
   * Clears password inputs.
   *
   * Очищает поля пароля.
   */
  const clearPasswords = (): void => {
    password.value = ''
    passwordConfirm.value = ''
  }

  /**
   * Validates and submits the new password confirmation step.
   *
   * Проверяет и отправляет шаг подтверждения нового пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitStep = async (): Promise<ApiData<CmsPasswordResetConfirmData> | undefined> => {
    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false

    if (!password.value) {
      stepElement.value?.focusPassword()
      return undefined
    }

    if (password.value.length < CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH) {
      stepElement.value?.focusPassword()
      return undefined
    }

    if (!passwordConfirm.value) {
      stepElement.value?.focusPasswordConfirm()
      return undefined
    }

    if (password.value !== passwordConfirm.value) {
      setError(CmsPasswordResetFormErrorKey.passwordMismatch)
      stepElement.value?.focusPasswordConfirm()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    let response: ApiData<CmsPasswordResetConfirmData> | undefined

    if (passwordResetFormChannel.value === CmsPasswordResetChannel.email) {
      const normalizedToken = passwordResetFormToken.value.trim()

      if (!normalizedToken) {
        setPasswordResetFormStep(CmsPasswordResetFormStep.verify)
        setPasswordResetVerifyError(CmsPasswordResetFormErrorKey.verify)
        return undefined
      }

      response = await confirmPasswordReset({
        channel: CmsPasswordResetChannel.email,
        token: normalizedToken,
        password: password.value
      })
    } else {
      const phone = resolvePhoneIdentifier()
      const normalizedCode = passwordResetFormCode.value.trim()

      if (!phone || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
        setPasswordResetFormStep(CmsPasswordResetFormStep.verify)
        setPasswordResetVerifyError(CmsPasswordResetFormErrorKey.verify)
        return undefined
      }

      response = await confirmPasswordReset({
        channel: CmsPasswordResetChannel.sms,
        phone,
        code: normalizedCode,
        password: password.value
      })
    }

    if (response && isApiSuccess(response) && response.data?.reset) {
      clearPasswords()
      clearPasswordResetVerifyFields()
      clearError()
      nextPasswordResetFormStep()
      return response
    }

    setError(CmsPasswordResetFormErrorKey.confirm)
    return response
  }

  return {
    passwordResetFormConfirmStepElement: stepElement,
    passwordResetFormPassword: password,
    passwordResetFormPasswordConfirm: passwordConfirm,
    passwordResetFormConfirmError: error,
    passwordResetFormConfirmErrorKey: errorKey,
    clearPasswordResetConfirmError: clearError,
    updatePasswordResetFormPassword: updatePassword,
    updatePasswordResetFormPasswordConfirm: updatePasswordConfirm,
    clearPasswordResetPasswords: clearPasswords,
    submitPasswordResetConfirmStep: submitStep
  }
})

/**
 * Manages the `confirm` step of `CmsPasswordResetForm` via `executeUseProvide`: password inputs,
 * validation, and confirmation request submission.
 *
 * Управляет шагом `confirm` формы `CmsPasswordResetForm` через `executeUseProvide`: полями пароля,
 * валидацией и отправкой запроса подтверждения.
 * @returns Confirm step state and handlers / Состояние и обработчики шага подтверждения
 */
export const useCmsPasswordResetFormConfirm = (): ReturnType<typeof useCmsPasswordResetFormConfirmItem> => useCmsPasswordResetFormConfirmItem()
