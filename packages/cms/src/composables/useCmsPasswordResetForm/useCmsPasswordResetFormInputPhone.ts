import { executeUseProvide, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from './useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import { CmsPasswordResetFormField } from '../../types/user/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetRequestData
} from '../../types/user/cmsPasswordResetTypes'

/** Return contract for `useCmsPasswordResetFormInputPhone` / Возвращаемый контракт `useCmsPasswordResetFormInputPhone` */
export interface UseCmsPasswordResetFormInputPhoneReturn {
  /** Validates and sends a password reset request via SMS / Проверяет и отправляет запрос сброса пароля по SMS */
  submitPasswordResetFormInputPhone(): Promise<ApiData<CmsPasswordResetRequestData> | false | undefined>
}

/** Internal provide/inject singleton for the phone input / Внутренний provide/inject-синглтон поля телефона */
const useCmsPasswordResetFormInputPhoneItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormInputPhoneReturn => {
  const { requestPasswordReset } = useCmsPasswordReset()
  const { resolvePasswordResetFormPhoneIdentifier } = useCmsPasswordResetFormValues()
  const {
    checkPasswordResetFormElementValidity,
    focusPasswordResetFormElement
  } = useCmsPasswordResetFormElements()

  /**
   * Validates the phone input and requests a password reset via SMS.
   *
   * Проверяет поле телефона и отправляет запрос сброса пароля по SMS.
   * @returns API response payload, `false` when validation fails, or `undefined` on network error / Ответ API, `false` при ошибке валидации или `undefined` при сетевом сбое
   */
  const submit = async (): Promise<ApiData<CmsPasswordResetRequestData> | false | undefined> => {
    const identifier = resolvePasswordResetFormPhoneIdentifier()

    if (
      !identifier
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.phone)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.phone)
      return false
    }

    return await requestPasswordReset({
      channel: CmsPasswordResetChannel.sms,
      identifier
    })
  }

  return {
    submitPasswordResetFormInputPhone: submit
  }
})

/**
 * Validates and submits SMS password reset requests for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Проверяет и отправляет запросы сброса пароля по SMS для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Phone input submit handler / Обработчик отправки поля телефона
 */
export const useCmsPasswordResetFormInputPhone = (): ReturnType<typeof useCmsPasswordResetFormInputPhoneItem> => useCmsPasswordResetFormInputPhoneItem()
