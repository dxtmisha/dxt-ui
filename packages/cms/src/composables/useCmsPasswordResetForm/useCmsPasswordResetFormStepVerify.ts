import { watch } from 'vue'
import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormErrors } from './useCmsPasswordResetFormErrors'
import {
  CMS_PASSWORD_RESET_SMS_CODE_LENGTH,
  useCmsPasswordResetFormInputCode
} from './useCmsPasswordResetFormInputCode'
import { useCmsPasswordResetFormInputToken } from './useCmsPasswordResetFormInputToken'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep
} from '../../types/user/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetVerifyData
} from '../../types/user/cmsPasswordResetTypes'

export { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from './useCmsPasswordResetFormInputCode'

/** Return contract for `useCmsPasswordResetFormStepVerify` / Возвращаемый контракт `useCmsPasswordResetFormStepVerify` */
export interface UseCmsPasswordResetFormStepVerifyReturn {
  /** Validates and submits the verification step / Проверяет и отправляет шаг проверки */
  submitPasswordResetFormStepVerify(): Promise<ApiData<CmsPasswordResetVerifyData> | undefined>
}

/** Internal provide/inject singleton for the verification steps / Внутренний provide/inject-синглтон шагов проверки */
const useCmsPasswordResetFormStepVerifyItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormStepVerifyReturn => {
  const { passwordResetLoading } = useCmsPasswordReset()
  const {
    isPasswordResetFormStepVerify,
    setPasswordResetFormStep
  } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const {
    passwordResetFormCode,
    resolvePasswordResetFormPhoneIdentifier
  } = useCmsPasswordResetFormValues()
  const {
    setPasswordResetFormError,
    clearPasswordResetFormError
  } = useCmsPasswordResetFormErrors()
  const { submitPasswordResetFormInputToken } = useCmsPasswordResetFormInputToken()
  const { submitPasswordResetFormInputCode } = useCmsPasswordResetFormInputCode()

  /**
   * Handles the API response: updates error state and reports whether verification succeeded.
   *
   * Обрабатывает ответ API: обновляет статус ошибки и возвращает результат проверки.
   * @param response API response payload / Ответ API
   * @returns Whether verification succeeded / Успешна ли проверка
   */
  const handleResponse = (
    response: ApiData<CmsPasswordResetVerifyData> | undefined
  ): boolean => {
    if (
      response
      && isApiSuccess(response)
      && response.valid
    ) {
      clearPasswordResetFormError()
      return true
    }

    setPasswordResetFormError(CmsPasswordResetFormErrorKey.verify)
    return false
  }

  /**
   * Submits the verification credential of the currently selected channel.
   *
   * Отправляет код или токен проверки для выбранного канала.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitChannel = (): Promise<ApiData<CmsPasswordResetVerifyData> | false | undefined> => {
    switch (passwordResetFormChannel.value) {
      case CmsPasswordResetChannel.email:
        return submitPasswordResetFormInputToken()
      case CmsPasswordResetChannel.sms:
        return submitPasswordResetFormInputCode()
    }
  }

  /**
   * Validates and submits the password reset verification step.
   *
   * Проверяет и отправляет шаг проверки сброса пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitStep = async (): Promise<ApiData<CmsPasswordResetVerifyData> | undefined> => {
    if (passwordResetLoading.value) {
      return undefined
    }

    const response = await submitChannel()

    if (response === false) {
      return undefined
    }

    if (handleResponse(response)) {
      setPasswordResetFormStep(CmsPasswordResetFormStep.confirm)
    }

    return response
  }

  watch(passwordResetFormCode, (code) => {
    if (
      isPasswordResetFormStepVerify.value
      && code.trim().length >= CMS_PASSWORD_RESET_SMS_CODE_LENGTH
      && resolvePasswordResetFormPhoneIdentifier()
    ) {
      void submitStep()
    }
  }, { flush: 'post' })

  return {
    submitPasswordResetFormStepVerify: submitStep
  }
})

/**
 * Manages the verification steps of `CmsPasswordResetForm` via `executeUseProvide`:
 * channel delegation (`InputToken` / `InputCode`) and OTP auto-submit.
 *
 * Управляет шагами проверки формы `CmsPasswordResetForm` через `executeUseProvide`:
 * делегированием по каналу (`InputToken` / `InputCode`) и автоотправкой OTP.
 * @returns Verify step submit handler / Обработчик отправки шага проверки
 */
export const useCmsPasswordResetFormStepVerify = (): ReturnType<typeof useCmsPasswordResetFormStepVerifyItem> => useCmsPasswordResetFormStepVerifyItem()
