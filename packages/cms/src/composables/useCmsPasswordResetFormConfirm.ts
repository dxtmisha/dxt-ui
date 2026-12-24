import { ref, useTemplateRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequest } from './useCmsPasswordResetFormRequest'
import {
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
  useCmsPasswordResetFormVerify
} from './useCmsPasswordResetFormVerify'
import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep,
  type CmsPasswordResetConfirmStepExpose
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
  passwordResetFormConfirmStepElement: TemplateRef<CmsPasswordResetConfirmStepExpose>
  /** New password input value / Значение поля нового пароля */
  passwordResetFormPassword: Ref<string>
  /** New password confirmation value / Значение поля подтверждения нового пароля */
  passwordResetFormPasswordConfirm: Ref<string>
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
  const {
    passwordResetFormElement,
    passwordResetFormStep,
    clearPasswordResetFormAlerts,
    setPasswordResetFormError
  } = useCmsPasswordResetForm()
  const { isPasswordResetFormEmailChannel } = useCmsPasswordResetFormChannel()
  const { resolvePhoneIdentifier } = useCmsPasswordResetFormRequest()
  const {
    passwordResetFormToken,
    passwordResetFormCode,
    clearPasswordResetVerifyFields
  } = useCmsPasswordResetFormVerify()

  /** Template ref to the confirm step subcomponent / Ссылка на подкомпонент шага подтверждения */
  const passwordResetFormConfirmStepElement = useTemplateRef<CmsPasswordResetConfirmStepExpose>('confirmStepElement')

  /** New password input value / Значение нового пароля */
  const passwordResetFormPassword = ref('')
  /** New password confirmation value / Значение подтверждения нового пароля */
  const passwordResetFormPasswordConfirm = ref('')

  /**
   * Updates the new password input value.
   *
   * Обновляет значение поля нового пароля.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormPassword = (value: unknown): void => {
    passwordResetFormPassword.value = String(value ?? '')
  }

  /**
   * Updates the confirm password input value.
   *
   * Обновляет значение поля подтверждения нового пароля.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormPasswordConfirm = (value: unknown): void => {
    passwordResetFormPasswordConfirm.value = String(value ?? '')
  }

  /**
   * Clears password inputs.
   *
   * Очищает поля пароля.
   */
  const clearPasswordResetPasswords = (): void => {
    passwordResetFormPassword.value = ''
    passwordResetFormPasswordConfirm.value = ''
  }

  /**
   * Validates and submits the new password confirmation step.
   *
   * Проверяет и отправляет шаг подтверждения нового пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitPasswordResetConfirmStep = async (): Promise<ApiData<CmsPasswordResetConfirmData> | undefined> => {
    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false

    if (!passwordResetFormPassword.value) {
      passwordResetFormConfirmStepElement.value?.focusPassword()
      return undefined
    }

    if (passwordResetFormPassword.value.length < CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH) {
      passwordResetFormConfirmStepElement.value?.focusPassword()
      return undefined
    }

    if (!passwordResetFormPasswordConfirm.value) {
      passwordResetFormConfirmStepElement.value?.focusPasswordConfirm()
      return undefined
    }

    if (passwordResetFormPassword.value !== passwordResetFormPasswordConfirm.value) {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.passwordMismatch)
      passwordResetFormConfirmStepElement.value?.focusPasswordConfirm()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    let response: ApiData<CmsPasswordResetConfirmData> | undefined

    if (isPasswordResetFormEmailChannel.value) {
      const normalizedToken = passwordResetFormToken.value.trim()

      if (!normalizedToken) {
        passwordResetFormStep.value = CmsPasswordResetFormStep.verify
        setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
        return undefined
      }

      response = await confirmPasswordReset({
        channel: CmsPasswordResetChannel.email,
        token: normalizedToken,
        password: passwordResetFormPassword.value
      })
    } else {
      const phone = resolvePhoneIdentifier()
      const normalizedCode = passwordResetFormCode.value.trim()

      if (!phone || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
        passwordResetFormStep.value = CmsPasswordResetFormStep.verify
        setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
        return undefined
      }

      response = await confirmPasswordReset({
        channel: CmsPasswordResetChannel.sms,
        phone,
        code: normalizedCode,
        password: passwordResetFormPassword.value
      })
    }

    if (response && isApiSuccess(response) && response.data?.reset) {
      clearPasswordResetPasswords()
      clearPasswordResetVerifyFields()
      clearPasswordResetFormAlerts()
      passwordResetFormStep.value = CmsPasswordResetFormStep.success
      return response
    }

    setPasswordResetFormError(CmsPasswordResetFormErrorKey.confirm)
    return response
  }

  return {
    passwordResetFormConfirmStepElement,
    passwordResetFormPassword,
    passwordResetFormPasswordConfirm,
    updatePasswordResetFormPassword,
    updatePasswordResetFormPasswordConfirm,
    clearPasswordResetPasswords,
    submitPasswordResetConfirmStep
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
