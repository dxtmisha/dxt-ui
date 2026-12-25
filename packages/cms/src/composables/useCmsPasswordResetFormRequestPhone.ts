import { ref, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import type { CmsPasswordResetFormFieldInstance } from '../types/cmsPasswordResetFormTypes'

/** Return contract for `useCmsPasswordResetFormRequestPhone` / Возвращаемый контракт `useCmsPasswordResetFormRequestPhone` */
export interface UseCmsPasswordResetFormRequestPhoneReturn {
  /** Ref to the phone input outlet / Ссылка на поле телефона */
  passwordResetFormPhoneElement: Ref<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance> | undefined>
  /** Formatted phone input value / Отформатированное значение поля телефона */
  passwordResetFormPhone: Ref<string>
  /** Normalized E.164 phone value / Нормализованное E.164 значение телефона */
  passwordResetFormPhoneE164: Ref<string>
  /** Resolves the phone identifier preferring E.164 / Возвращает идентификатор телефона с приоритетом E.164 */
  resolvePhoneIdentifier(): string
  /** Updates the formatted phone input value / Обновляет отформатированное значение поля телефона */
  updatePasswordResetFormPhone(value: unknown): void
  /** Updates the normalized E.164 phone value / Обновляет нормализованное E.164 значение телефона */
  updatePasswordResetFormPhoneE164(value: unknown): void
  /** Validates the phone input directly via its component / Проверяет валидность поля телефона напрямую через компонент */
  checkPasswordResetFormPhoneValidity(): boolean
  /** Focuses the phone input / Устанавливает фокус на поле телефона */
  focusPasswordResetFormPhone(): void
}

/** Internal provide/inject singleton for the phone request channel / Внутренний provide/inject-синглтон канала телефона */
const useCmsPasswordResetFormRequestPhoneItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormRequestPhoneReturn => {
  /** Ref to the phone input outlet / Ссылка на поле телефона */
  const element = ref<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>()
  /** Formatted phone input value / Отформатированное значение поля телефона */
  const phone = ref('')
  /** Normalized E.164 phone value / Нормализованное E.164 значение телефона */
  const phoneE164 = ref('')

  /**
   * Resolves the phone identifier preferring normalized E.164 output.
   *
   * Возвращает идентификатор телефона с приоритетом нормализованного формата E.164.
   * @returns Trimmed phone identifier / Очищенный идентификатор телефона
   */
  const resolveIdentifier = (): string => {
    return phoneE164.value.trim() || phone.value.trim()
  }

  /**
   * Updates the formatted phone input value.
   *
   * Обновляет отформатированное значение поля телефона.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const update = (value: unknown): void => {
    phone.value = String(value ?? '')
  }

  /**
   * Updates the normalized E.164 phone value.
   *
   * Обновляет нормализованное E.164 значение телефона.
   * @param value Raw E.164 value emitted by `input-phone` / Исходное E.164 значение из `input-phone`
   */
  const updateE164 = (value: unknown): void => {
    phoneE164.value = String(value ?? '')
  }

  /**
   * Validates the phone input directly through its component instance.
   *
   * Проверяет валидность поля телефона напрямую через экземпляр компонента.
   * @returns Whether the phone input passes validation / Проходит ли поле телефона валидацию
   */
  const checkValidity = (): boolean => {
    return element.value?.getElement()?.checkValidity?.() !== false
  }

  /**
   * Focuses the phone input.
   *
   * Устанавливает фокус на поле телефона.
   */
  const focus = (): void => {
    element.value?.getElement()?.toFocus?.()
  }

  return {
    passwordResetFormPhoneElement: element,
    passwordResetFormPhone: phone,
    passwordResetFormPhoneE164: phoneE164,
    resolvePhoneIdentifier: resolveIdentifier,
    updatePasswordResetFormPhone: update,
    updatePasswordResetFormPhoneE164: updateE164,
    checkPasswordResetFormPhoneValidity: checkValidity,
    focusPasswordResetFormPhone: focus
  }
})

/**
 * Manages the phone input state, E.164 normalization, and focus for the `request` step of `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет состоянием, нормализацией E.164 и фокусом поля телефона на шаге `request` формы `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Phone field state and helpers / Состояние поля телефона и вспомогательные функции
 */
export const useCmsPasswordResetFormRequestPhone = (): ReturnType<typeof useCmsPasswordResetFormRequestPhoneItem> => useCmsPasswordResetFormRequestPhoneItem()
