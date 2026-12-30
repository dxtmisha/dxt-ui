import { executeUseProvide, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormElements } from './useCmsPasswordResetFormElements'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import { CmsPasswordResetFormField } from '../../types/user/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetVerifyData
} from '../../types/user/cmsPasswordResetTypes'

/** Default SMS verification code digit length / Длина цифрового SMS-кода подтверждения по умолчанию */
export const CMS_PASSWORD_RESET_SMS_CODE_LENGTH = 6

/** Return contract for `useCmsPasswordResetFormInputCode` / Возвращаемый контракт `useCmsPasswordResetFormInputCode` */
export interface UseCmsPasswordResetFormInputCodeReturn {
  /** Validates phone and SMS code inputs and verifies the SMS code / Проверяет поля телефона и кода и отправляет проверку SMS-кода */
  submitPasswordResetFormInputCode(): Promise<ApiData<CmsPasswordResetVerifyData> | false | undefined>
}

/** Internal provide/inject singleton for the SMS code input / Внутренний provide/inject-синглтон поля SMS-кода */
const useCmsPasswordResetFormInputCodeItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormInputCodeReturn => {
  const { verifyPasswordReset } = useCmsPasswordReset()
  const {
    passwordResetFormCode,
    resolvePasswordResetFormPhoneIdentifier
  } = useCmsPasswordResetFormValues()
  const {
    checkPasswordResetFormElementValidity,
    focusPasswordResetFormElement
  } = useCmsPasswordResetFormElements()

  /**
   * Validates phone and SMS code inputs and verifies the SMS code.
   *
   * Проверяет поля телефона и SMS-кода и отправляет запрос проверки SMS-кода.
   * @returns API response payload, `false` when validation fails, or `undefined` on network error / Ответ API, `false` при ошибке валидации или `undefined` при сетевом сбое
   */
  const submit = async (): Promise<ApiData<CmsPasswordResetVerifyData> | false | undefined> => {
    const phone = resolvePasswordResetFormPhoneIdentifier()

    if (
      !phone
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.phone)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.phone)
      return false
    }

    const normalizedCode = passwordResetFormCode.value.trim()

    if (
      !normalizedCode
      || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH
      || !checkPasswordResetFormElementValidity(CmsPasswordResetFormField.code)
    ) {
      focusPasswordResetFormElement(CmsPasswordResetFormField.code)
      return false
    }

    return await verifyPasswordReset({
      channel: CmsPasswordResetChannel.sms,
      phone,
      code: normalizedCode
    })
  }

  return {
    submitPasswordResetFormInputCode: submit
  }
})

/**
 * Validates and verifies SMS codes for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Проверяет и отправляет запросы проверки SMS-кода для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns SMS code input submit handler / Обработчик отправки поля SMS-кода
 */
export const useCmsPasswordResetFormInputCode = (): ReturnType<typeof useCmsPasswordResetFormInputCodeItem> => useCmsPasswordResetFormInputCodeItem()
