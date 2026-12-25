import type { ComputedRef } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'

export { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from './useCmsPasswordResetFormInputCode'
export { CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH } from './useCmsPasswordResetFormStepConfirm'
export { CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS } from './useCmsPasswordResetFormStepRequest'

/** Return contract for `useCmsPasswordResetForm` / Возвращаемый контракт `useCmsPasswordResetForm` */
export interface UseCmsPasswordResetFormReturn {
  /** Whether any password reset request is currently running / Выполняется ли сейчас любой запрос сброса пароля */
  passwordResetFormLoading: ComputedRef<boolean>
}

/** Internal provide/inject singleton for shared `CmsPasswordResetForm` state / Внутренний provide/inject-синглтон общего состояния `CmsPasswordResetForm` */
const useCmsPasswordResetFormItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormReturn => {
  const { passwordResetLoading } = useCmsPasswordReset()

  return {
    passwordResetFormLoading: passwordResetLoading
  }
})

/**
 * Provides shared loading state for `CmsPasswordResetForm` across its subtree via `executeUseProvide`.
 *
 * Предоставляет общее состояние загрузки `CmsPasswordResetForm` для поддерева через `executeUseProvide`.
 * @returns Shared loading flag / Общий флаг загрузки
 */
export const useCmsPasswordResetForm = (): ReturnType<typeof useCmsPasswordResetFormItem> => useCmsPasswordResetFormItem()
