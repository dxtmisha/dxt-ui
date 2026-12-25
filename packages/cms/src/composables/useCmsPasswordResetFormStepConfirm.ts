import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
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
} from '../types/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetConfirmData
} from '../types/cmsPasswordResetTypes'

/** Default minimum length for the new password / Минимальная длина нового пароля по умолчанию */
export const CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH = 8

/** Return contract for `useCmsPasswordResetFormStepConfirm` / Возвращаемый контракт `useCmsPasswordResetFormStepConfirm` */
export interface UseCmsPasswordResetFormStepConfirmReturn {
  /** Validates and submits the confirmation step / Проверяет и отправляет шаг подтверждения */
  submitPasswordResetFormStepConfirm(onSuccess?: () => void): Promise<ApiData<CmsPasswordResetConfirmData> | undefined>
}

/** Internal provide/inject singleton for the `confirm` step / Внутренний provide/inject-синглтон шага `confirm` */
const useCmsPasswordResetFormStepConfirmItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormStepConfirmReturn => {
  const { confirmPasswordReset } = useCmsPasswordReset()
  const { passwordResetFormLoading } = useCmsPasswordResetForm()
  const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const {
    passwordResetFormToken,
    passwordResetFormCode,
    passwordResetFormPassword,
    passwordResetFormPasswordConfirm,
    resolvePasswordResetFormPhoneIdentifier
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
   * Validates and submits the new password confirmation step.
   *
   * Проверяет и отправляет шаг подтверждения нового пароля.
   * @param onSuccess Optional callback invoked when the password is saved before switching to `success` / Необязательный колбэк, вызываемый при сохранении пароля до перехода на шаг `success`
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitStep = async (
    onSuccess?: () => void
  ): Promise<ApiData<CmsPasswordResetConfirmData> | undefined> => {
    if (passwordResetFormLoading.value) {
      return undefined
    }

    if (
      !passwordResetFormPassword.value
      || passwordResetFormPassword.value.length < CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.password)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.password)
      return undefined
    }

    if (!passwordResetFormPasswordConfirm.value) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
      return undefined
    }

    if (passwordResetFormPassword.value !== passwordResetFormPasswordConfirm.value) {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.passwordMismatch)
      focusPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
      return undefined
    }

    if (!checkPasswordResetFormElementValidity(CmsPasswordResetFormField.passwordConfirm)) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.passwordConfirm)
      return undefined
    }

    let response: ApiData<CmsPasswordResetConfirmData> | undefined

    if (passwordResetFormChannel.value === CmsPasswordResetChannel.email) {
      const normalizedToken = passwordResetFormToken.value.trim()

      if (!normalizedToken) {
        setPasswordResetFormStep(CmsPasswordResetFormStep.verifyCode)
        setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
        return undefined
      }

      response = await confirmPasswordReset({
        channel: CmsPasswordResetChannel.email,
        token: normalizedToken,
        password: passwordResetFormPassword.value
      })
    } else {
      const phone = resolvePasswordResetFormPhoneIdentifier()
      const normalizedCode = passwordResetFormCode.value.trim()

      if (!phone || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
        setPasswordResetFormStep(CmsPasswordResetFormStep.verifyCode)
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

    if (response && isApiSuccess(response) && response.reset) {
      clearPasswordResetFormError()
      onSuccess?.()
      setPasswordResetFormStep(CmsPasswordResetFormStep.success)
      return response
    }

    setPasswordResetFormError(CmsPasswordResetFormErrorKey.confirm)
    return response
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
