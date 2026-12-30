import { ref, watch, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'

import type { CmsPasswordResetFormErrorKey } from '../../types/user/cmsPasswordResetFormTypes'

/** Return contract for `useCmsPasswordResetFormErrors` / Возвращаемый контракт `useCmsPasswordResetFormErrors` */
export interface UseCmsPasswordResetFormErrorsReturn {
  /** Active error code for the current step, or `undefined` when clean / Активный код ошибки текущего шага или `undefined` */
  passwordResetFormError: Ref<CmsPasswordResetFormErrorKey | undefined>
  /** Sets the active error code / Устанавливает активный код ошибки */
  setPasswordResetFormError(errorKey: CmsPasswordResetFormErrorKey): void
  /** Clears the active error code / Сбрасывает активный код ошибки */
  clearPasswordResetFormError(): void
}

/** Internal provide/inject singleton managing the active `CmsPasswordResetForm` error code / Внутренний provide/inject-синглтон активного кода ошибки `CmsPasswordResetForm` */
const useCmsPasswordResetFormErrorsItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormErrorsReturn => {
  const { passwordResetFormStep } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()

  /** Active error code for the form / Активный код ошибки формы */
  const error = ref<CmsPasswordResetFormErrorKey>()

  /**
   * Sets the active error code.
   *
   * Устанавливает активный код ошибки.
   * @param errorKey Error code / Код ошибки
   */
  const set = (errorKey: CmsPasswordResetFormErrorKey): void => {
    error.value = errorKey
  }

  /**
   * Clears the active error code.
   *
   * Сбрасывает активный код ошибки.
   */
  const clear = (): void => {
    error.value = undefined
  }

  watch([passwordResetFormStep, passwordResetFormChannel], clear, { flush: 'sync' })

  return {
    passwordResetFormError: error,
    setPasswordResetFormError: set,
    clearPasswordResetFormError: clear
  }
})

/**
 * Manages the active error code and automatic error clearing on step transitions
 * for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет активным кодом ошибки и его автоматическим сбросом при смене шага
 * для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Active error code ref and setters / Реактивный код ошибки и методы управления
 */
export const useCmsPasswordResetFormErrors = (): ReturnType<typeof useCmsPasswordResetFormErrorsItem> => useCmsPasswordResetFormErrorsItem()
