import { executeUseProvide, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from './useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import { CmsPasswordResetFormField } from '../../types/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetVerifyData
} from '../../types/cmsPasswordResetTypes'

/** Return contract for `useCmsPasswordResetFormInputToken` / Возвращаемый контракт `useCmsPasswordResetFormInputToken` */
export interface UseCmsPasswordResetFormInputTokenReturn {
  /** Validates and verifies the email reset token / Проверяет и отправляет токен сброса email */
  submitPasswordResetFormInputToken(): Promise<ApiData<CmsPasswordResetVerifyData> | undefined>
}

/** Internal provide/inject singleton for the email token input / Внутренний provide/inject-синглтон поля токена email */
const useCmsPasswordResetFormInputTokenItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormInputTokenReturn => {
  const { verifyPasswordReset } = useCmsPasswordReset()
  const { passwordResetFormToken } = useCmsPasswordResetFormValues()
  const {
    checkPasswordResetFormElementValidity,
    focusPasswordResetFormElement
  } = useCmsPasswordResetFormElements()

  /**
   * Validates the token input and verifies the email reset token.
   *
   * Проверяет поле токена и отправляет запрос проверки email-токена.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submit = async (): Promise<ApiData<CmsPasswordResetVerifyData> | undefined> => {
    const normalizedToken = passwordResetFormToken.value.trim()

    if (
      !normalizedToken
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.token)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.token)
      return undefined
    }

    return await verifyPasswordReset({
      channel: CmsPasswordResetChannel.email,
      token: normalizedToken
    })
  }

  return {
    submitPasswordResetFormInputToken: submit
  }
})

/**
 * Validates and verifies email reset tokens for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Проверяет и отправляет запросы проверки email-токена для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Email token input submit handler / Обработчик отправки поля токена email
 */
export const useCmsPasswordResetFormInputToken = (): ReturnType<typeof useCmsPasswordResetFormInputTokenItem> => useCmsPasswordResetFormInputTokenItem()
