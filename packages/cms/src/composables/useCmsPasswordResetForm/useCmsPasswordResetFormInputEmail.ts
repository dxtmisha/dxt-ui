import { executeUseProvide, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from './useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import { CmsPasswordResetFormField } from '../../types/user/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetRequestData
} from '../../types/user/cmsPasswordResetTypes'

/** Return contract for `useCmsPasswordResetFormInputEmail` / Возвращаемый контракт `useCmsPasswordResetFormInputEmail` */
export interface UseCmsPasswordResetFormInputEmailReturn {
  /** Validates and sends a password reset request via email / Проверяет и отправляет запрос сброса пароля по email */
  submitPasswordResetFormInputEmail(): Promise<ApiData<CmsPasswordResetRequestData> | false | undefined>
}

/** Internal provide/inject singleton for the email input / Внутренний provide/inject-синглтон поля email */
const useCmsPasswordResetFormInputEmailItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormInputEmailReturn => {
  const { requestPasswordReset } = useCmsPasswordReset()
  const { passwordResetFormEmail } = useCmsPasswordResetFormValues()
  const {
    checkPasswordResetFormElementValidity,
    focusPasswordResetFormElement
  } = useCmsPasswordResetFormElements()

  /**
   * Validates the email input and requests a password reset via email.
   *
   * Проверяет поле email и отправляет запрос сброса пароля по email.
   * @returns API response payload, `false` when validation fails, or `undefined` on network error / Ответ API, `false` при ошибке валидации или `undefined` при сетевом сбое
   */
  const submit = async (): Promise<ApiData<CmsPasswordResetRequestData> | false | undefined> => {
    const identifier = passwordResetFormEmail.value.trim()

    if (
      !identifier
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.email)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.email)
      return false
    }

    return await requestPasswordReset({
      channel: CmsPasswordResetChannel.email,
      identifier
    })
  }

  return {
    submitPasswordResetFormInputEmail: submit
  }
})

/**
 * Validates and submits email password reset requests for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Проверяет и отправляет запросы сброса пароля по email для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Email input submit handler / Обработчик отправки поля email
 */
export const useCmsPasswordResetFormInputEmail = (): ReturnType<typeof useCmsPasswordResetFormInputEmailItem> => useCmsPasswordResetFormInputEmailItem()
