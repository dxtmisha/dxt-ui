import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormElements } from './useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormErrors } from './useCmsPasswordResetFormErrors'
import { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from './useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormField,
  CmsPasswordResetFormStep
} from '../../types/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetConfirmData
} from '../../types/cmsPasswordResetTypes'

/** Default minimum length for the new password / Минимальная длина нового пароля по умолчанию */
export const CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH = 8

/** Return contract for `useCmsPasswordResetFormStepConfirm` / Возвращаемый контракт `useCmsPasswordResetFormStepConfirm` */
export interface UseCmsPasswordResetFormStepConfirmReturn {
  /** Validates and submits the confirmation step / Проверяет и отправляет шаг подтверждения */
  submitPasswordResetFormStepConfirm(): Promise<boolean>
}

/** Internal provide/inject singleton for the `confirm` step / Внутренний provide/inject-синглтон шага `confirm` */
const useCmsPasswordResetFormStepConfirmItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormStepConfirmReturn => {
  const {
    passwordResetLoading,
    confirmPasswordReset
  } = useCmsPasswordReset()
  const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const {
    passwordResetFormToken,
    passwordResetFormCode,
    passwordResetFormPassword,
    passwordResetFormPasswordConfirm,
    resolvePasswordResetFormPhoneIdentifier,
    updatePasswordResetFormSuccess
  } = useCmsPasswordResetFormValues()
  const {
    checkPasswordResetFormElementValidity,
    focusPasswordResetFormElement
  } = useCmsPasswordResetFormElements()
  const {
    setPasswordResetFormError,
    clearPasswordResetFormError
  } = useCmsPasswordResetFormErrors()

  /**
   * Validates the new password and its confirmation, focusing the first invalid field.
   *
   * Проверяет новый пароль и его подтверждение, фокусируя первое некорректное поле.
   * @returns Whether both password fields are valid / Корректны ли оба поля пароля
   */
  const validatePasswords = (): boolean => {
    if (
      !passwordResetFormPassword.value
      || passwordResetFormPassword.value.length < CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.password)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.password)
      return false
    }

    if (!passwordResetFormPasswordConfirm.value) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
      return false
    }

    if (passwordResetFormPassword.value !== passwordResetFormPasswordConfirm.value) {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.passwordMismatch)
      focusPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
      return false
    }

    if (!checkPasswordResetFormElementValidity(CmsPasswordResetFormField.passwordConfirm)) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
      return false
    }

    return true
  }

  /**
   * Handles the confirmation API response: switches to `success` or sets the `confirm` error.
   *
   * Обрабатывает ответ API подтверждения: переводит на шаг `success` или выставляет ошибку `confirm`.
   * @param response API response payload / Ответ API
   * @returns Whether the password was saved / Сохранён ли пароль
   */
  const handleResponse = (
    response: ApiData<CmsPasswordResetConfirmData> | undefined
  ): boolean => {
    if (
      response
      && isApiSuccess(response)
      && response.reset
    ) {
      clearPasswordResetFormError()
      setPasswordResetFormStep(CmsPasswordResetFormStep.success)
      updatePasswordResetFormSuccess(true)
      return true
    }

    setPasswordResetFormError(CmsPasswordResetFormErrorKey.confirm)
    return false
  }

  /**
   * Confirms the new password using the email reset token.
   *
   * Подтверждает новый пароль по токену сброса из email.
   * @returns Whether the password was saved / Сохранён ли пароль
   */
  const confirmEmail = async (): Promise<boolean> => {
    const normalizedToken = passwordResetFormToken.value.trim()

    if (!normalizedToken) {
      setPasswordResetFormStep(CmsPasswordResetFormStep.verifyCode)
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
      return false
    }

    const response = await confirmPasswordReset({
      channel: CmsPasswordResetChannel.email,
      token: normalizedToken,
      password: passwordResetFormPassword.value
    })

    return handleResponse(response)
  }

  /**
   * Confirms the new password using the phone number and SMS code.
   *
   * Подтверждает новый пароль по номеру телефона и SMS-коду.
   * @returns Whether the password was saved / Сохранён ли пароль
   */
  const confirmSms = async (): Promise<boolean> => {
    const phone = resolvePasswordResetFormPhoneIdentifier()
    const normalizedCode = passwordResetFormCode.value.trim()

    if (
      !phone
      || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH
    ) {
      setPasswordResetFormStep(CmsPasswordResetFormStep.verifyCode)
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
      return false
    }

    const response = await confirmPasswordReset({
      channel: CmsPasswordResetChannel.sms,
      phone,
      code: normalizedCode,
      password: passwordResetFormPassword.value
    })

    return handleResponse(response)
  }

  /**
   * Validates and submits the new password confirmation step.
   *
   * Проверяет и отправляет шаг подтверждения нового пароля.
   * @returns Whether the password was saved / Сохранён ли пароль
   */
  const submitStep = async (): Promise<boolean> => {
    if (
      passwordResetLoading.value
      || !validatePasswords()
    ) {
      return false
    }

    switch (passwordResetFormChannel.value) {
      case CmsPasswordResetChannel.email:
        return confirmEmail()
      case CmsPasswordResetChannel.sms:
        return confirmSms()
    }

    return false
  }

  return {
    submitPasswordResetFormStepConfirm: submitStep
  }
})

/**
 * Manages the `confirm` step of `CmsPasswordResetForm` via `executeUseProvide`:
 * password validation and confirmation request submission.
 *
 * Управляет шагом `confirm` формы `CmsPasswordResetForm` через `executeUseProvide`:
 * валидацией пароля и отправкой запроса подтверждения.
 * @returns Confirm step submit handler / Обработчик отправки шага подтверждения
 */
export const useCmsPasswordResetFormStepConfirm = (): ReturnType<typeof useCmsPasswordResetFormStepConfirmItem> => useCmsPasswordResetFormStepConfirmItem()
