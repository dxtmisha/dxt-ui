import { ref, watch, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'

import { CmsPasswordResetFormStep } from '../../types/user/cmsPasswordResetFormTypes'

/** Return contract for `useCmsPasswordResetFormValues` / Возвращаемый контракт `useCmsPasswordResetFormValues` */
export interface UseCmsPasswordResetFormValuesReturn {
  /** Email input value / Значение поля email */
  passwordResetFormEmail: Ref<string>
  /** Formatted phone input value / Отформатированное значение поля телефона */
  passwordResetFormPhone: Ref<string>
  /** Email reset token value / Значение токена сброса email */
  passwordResetFormToken: Ref<string>
  /** SMS verification code value / Значение SMS-кода подтверждения */
  passwordResetFormCode: Ref<string>
  /** New password input value / Значение поля нового пароля */
  passwordResetFormPassword: Ref<string>
  /** Confirm password input value / Значение поля подтверждения нового пароля */
  passwordResetFormPasswordConfirm: Ref<string>
  /** Whether the new password has been saved successfully / Успешно ли сохранён новый пароль */
  passwordResetFormSuccess: Ref<boolean>
  /** Whether the user asked to leave the form from the success step / Запросил ли пользователь выход из формы с шага успеха */
  passwordResetFormBack: Ref<boolean>
  /** Resolves the phone identifier preferring normalized E.164 / Возвращает идентификатор телефона с приоритетом E.164 */
  resolvePasswordResetFormPhoneIdentifier(): string
  /** Updates the email input value / Обновляет значение поля email */
  updatePasswordResetFormEmail(value: unknown): void
  /** Updates the formatted phone input value / Обновляет отформатированное значение поля телефона */
  updatePasswordResetFormPhone(value: unknown): void
  /** Updates the normalized E.164 phone value / Обновляет нормализованное E.164 значение телефона */
  updatePasswordResetFormPhoneE164(value: unknown): void
  /** Updates the email reset token value / Обновляет значение токена сброса email */
  updatePasswordResetFormToken(value: unknown): void
  /** Updates the SMS verification code value / Обновляет значение SMS-кода подтверждения */
  updatePasswordResetFormCode(value: unknown): void
  /** Updates the new password input value / Обновляет значение поля нового пароля */
  updatePasswordResetFormPassword(value: unknown): void
  /** Updates the confirm password input value / Обновляет значение поля подтверждения нового пароля */
  updatePasswordResetFormPasswordConfirm(value: unknown): void
  /** Updates the successful password save flag / Обновляет флаг успешного сохранения пароля */
  updatePasswordResetFormSuccess(value: boolean): void
  /** Updates the leave-from-success-step flag / Обновляет флаг выхода с шага успеха */
  updatePasswordResetFormBack(value: boolean): void
  /** Clears token and SMS code values / Очищает поля токена и SMS-кода */
  clearPasswordResetFormVerifyValues(): void
  /** Clears new password and confirmation values / Очищает поля пароля */
  clearPasswordResetFormPasswordValues(): void
  /** Clears all form field values / Очищает все значения полей формы */
  clearPasswordResetFormValues(): void
}

/** Internal provide/inject singleton for all `CmsPasswordResetForm` field values / Внутренний provide/inject-синглтон всех значений полей `CmsPasswordResetForm` */
const useCmsPasswordResetFormValuesItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormValuesReturn => {
  const { passwordResetFormStep } = useCmsPasswordResetFormStep()

  /** Email input value / Значение поля email */
  const email = ref('')
  /** Formatted phone input value / Отформатированное значение поля телефона */
  const phone = ref('')
  /** Normalized E.164 phone value / Нормализованное E.164 значение телефона */
  const phoneE164 = ref('')
  /** Email reset token value / Значение токена сброса email */
  const token = ref('')
  /** SMS verification code value / Значение SMS-кода подтверждения */
  const code = ref('')
  /** New password input value / Значение нового пароля */
  const password = ref('')
  /** Confirm password input value / Значение подтверждения нового пароля */
  const passwordConfirm = ref('')
  /** Whether the new password has been saved successfully / Успешно ли сохранён новый пароль */
  const success = ref(false)
  /** Whether the user asked to leave the form from the success step / Запросил ли пользователь выход из формы с шага успеха */
  const back = ref(false)

  /**
   * Resolves the phone identifier preferring normalized E.164 output.
   *
   * Возвращает идентификатор телефона с приоритетом нормализованного формата E.164.
   * @returns Trimmed phone identifier / Очищенный идентификатор телефона
   */
  const resolvePhoneIdentifier = (): string => {
    return phoneE164.value.trim() || phone.value.trim()
  }

  /**
   * Updates the email input value.
   *
   * Обновляет значение поля email.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updateEmail = (value: unknown): void => {
    email.value = String(value ?? '')
  }

  /**
   * Updates the formatted phone input value.
   *
   * Обновляет отформатированное значение поля телефона.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePhone = (value: unknown): void => {
    phone.value = String(value ?? '')
  }

  /**
   * Updates the normalized E.164 phone value.
   *
   * Обновляет нормализованное E.164 значение телефона.
   * @param value Raw E.164 value emitted by `input-phone` / Исходное E.164 значение из `input-phone`
   */
  const updatePhoneE164 = (value: unknown): void => {
    phoneE164.value = String(value ?? '')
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
   * Updates the SMS verification code value.
   *
   * Обновляет значение SMS-кода подтверждения.
   * @param value Raw value from `input-code` update event / Исходное значение события обновления `input-code`
   */
  const updateCode = (value: unknown): void => {
    const nextCode = String(value ?? '')

    if (nextCode !== code.value) {
      code.value = nextCode
    }
  }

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
   * Updates the successful password save flag.
   *
   * Обновляет флаг успешного сохранения пароля.
   * @param value Whether the password has been saved / Сохранён ли пароль
   */
  const updateSuccess = (value: boolean): void => {
    success.value = value
  }

  /**
   * Updates the leave-from-success-step flag.
   *
   * Обновляет флаг выхода с шага успеха.
   * @param value Whether the user asked to leave the form / Запросил ли пользователь выход из формы
   */
  const updateBack = (value: boolean): void => {
    back.value = value
  }

  /**
   * Clears token and SMS code inputs.
   *
   * Очищает поля токена и SMS-кода.
   */
  const clearVerify = (): void => {
    token.value = ''
    code.value = ''
  }

  /**
   * Clears new password and confirmation inputs.
   *
   * Очищает поля нового пароля и подтверждения.
   */
  const clearPasswords = (): void => {
    password.value = ''
    passwordConfirm.value = ''
  }

  /**
   * Clears all form field values.
   *
   * Очищает все значения полей формы.
   */
  const clearAll = (): void => {
    email.value = ''
    phone.value = ''
    phoneE164.value = ''
    clearVerify()
    clearPasswords()
  }

  watch(passwordResetFormStep, (step) => {
    if (step !== CmsPasswordResetFormStep.success) {
      updateSuccess(false)
    }

    switch (step) {
      case CmsPasswordResetFormStep.success:
        clearAll()
        break

      case CmsPasswordResetFormStep.request:
      case CmsPasswordResetFormStep.verifySent:
      case CmsPasswordResetFormStep.verifyCode:
        clearVerify()
        clearPasswords()
        break

      case CmsPasswordResetFormStep.confirm:
        clearPasswords()
        break
    }
  }, { flush: 'sync' })

  return {
    passwordResetFormEmail: email,
    passwordResetFormPhone: phone,
    passwordResetFormToken: token,
    passwordResetFormCode: code,
    passwordResetFormPassword: password,
    passwordResetFormPasswordConfirm: passwordConfirm,
    passwordResetFormSuccess: success,
    passwordResetFormBack: back,
    resolvePasswordResetFormPhoneIdentifier: resolvePhoneIdentifier,
    updatePasswordResetFormEmail: updateEmail,
    updatePasswordResetFormPhone: updatePhone,
    updatePasswordResetFormPhoneE164: updatePhoneE164,
    updatePasswordResetFormToken: updateToken,
    updatePasswordResetFormCode: updateCode,
    updatePasswordResetFormPassword: updatePassword,
    updatePasswordResetFormPasswordConfirm: updatePasswordConfirm,
    updatePasswordResetFormSuccess: updateSuccess,
    updatePasswordResetFormBack: updateBack,
    clearPasswordResetFormVerifyValues: clearVerify,
    clearPasswordResetFormPasswordValues: clearPasswords,
    clearPasswordResetFormValues: clearAll
  }
})

/**
 * Manages all reactive field values and cleanup for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет всеми реактивными значениями полей и их очисткой для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Reactive field values, updaters, and clear helpers / Реактивные значения полей, сеттеры и очистка
 */
export const useCmsPasswordResetFormValues = (): ReturnType<typeof useCmsPasswordResetFormValuesItem> => useCmsPasswordResetFormValuesItem()
