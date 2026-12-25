import { ref, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import type { CmsPasswordResetFormFieldInstance } from '../types/cmsPasswordResetFormTypes'

/** Return contract for `useCmsPasswordResetFormRequestEmail` / Возвращаемый контракт `useCmsPasswordResetFormRequestEmail` */
export interface UseCmsPasswordResetFormRequestEmailReturn {
  /** Ref to the email input outlet / Ссылка на поле email */
  passwordResetFormEmailElement: Ref<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance> | undefined>
  /** Email input value / Значение поля email */
  passwordResetFormEmail: Ref<string>
  /** Updates the email input value / Обновляет значение поля email */
  updatePasswordResetFormEmail(value: unknown): void
  /** Validates the email input directly via its component / Проверяет валидность поля email напрямую через компонент */
  checkPasswordResetFormEmailValidity(): boolean
  /** Focuses the email input / Устанавливает фокус на поле email */
  focusPasswordResetFormEmail(): void
}

/** Internal provide/inject singleton for the email request channel / Внутренний provide/inject-синглтон канала email */
const useCmsPasswordResetFormRequestEmailItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormRequestEmailReturn => {
  /** Ref to the email input outlet / Ссылка на поле email */
  const element = ref<CmsComponentOutletExpose<CmsPasswordResetFormFieldInstance>>()
  /** Email input value / Значение поля email */
  const email = ref('')

  /**
   * Updates the email input value.
   *
   * Обновляет значение поля email.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const update = (value: unknown): void => {
    email.value = String(value ?? '')
  }

  /**
   * Validates the email input directly through its component instance.
   *
   * Проверяет валидность поля email напрямую через экземпляр компонента.
   * @returns Whether the email input passes validation / Проходит ли поле email валидацию
   */
  const checkValidity = (): boolean => {
    return element.value?.getElement()?.checkValidity?.() !== false
  }

  /**
   * Focuses the email input.
   *
   * Устанавливает фокус на поле email.
   */
  const focus = (): void => {
    element.value?.getElement()?.toFocus?.()
  }

  return {
    passwordResetFormEmailElement: element,
    passwordResetFormEmail: email,
    updatePasswordResetFormEmail: update,
    checkPasswordResetFormEmailValidity: checkValidity,
    focusPasswordResetFormEmail: focus
  }
})

/**
 * Manages the email input state and focus for the `request` step of `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет состоянием и фокусом поля email на шаге `request` формы `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Email field state and helpers / Состояние поля email и вспомогательные функции
 */
export const useCmsPasswordResetFormRequestEmail = (): ReturnType<typeof useCmsPasswordResetFormRequestEmailItem> => useCmsPasswordResetFormRequestEmailItem()
