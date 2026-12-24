import { useTemplateRef, type ComputedRef, type TemplateRef } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import type { CmsPasswordResetFormInstance } from '../types/cmsPasswordResetFormTypes'

export { CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH } from './useCmsPasswordResetFormConfirm'
export { CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS } from './useCmsPasswordResetFormRequest'
export { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from './useCmsPasswordResetFormVerify'

/** Return contract for `useCmsPasswordResetForm` / Возвращаемый контракт `useCmsPasswordResetForm` */
export interface UseCmsPasswordResetFormReturn {
  /** Template ref to the `CmsComponentOutlet` wrapping the form component / Ссылка на `CmsComponentOutlet`, оборачивающий форму */
  passwordResetFormElement: TemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormInstance>>
  /** Whether any password reset request is currently running / Выполняется ли сейчас любой запрос сброса пароля */
  passwordResetFormLoading: ComputedRef<boolean>
}

/** Internal provide/inject singleton for shared `CmsPasswordResetForm` state / Внутренний provide/inject-синглтон общего состояния `CmsPasswordResetForm` */
const useCmsPasswordResetFormItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormReturn => {
  const { passwordResetLoading } = useCmsPasswordReset()

  /** Template ref to the `CmsComponentOutlet` wrapping the form / Ссылка на `CmsComponentOutlet`, оборачивающий форму */
  const element = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormInstance>>('formElement')

  return {
    passwordResetFormElement: element,
    passwordResetFormLoading: passwordResetLoading
  }
})

/**
 * Provides shared form element ref and loading state for `CmsPasswordResetForm` across its subtree via `executeUseProvide`.
 *
 * Предоставляет общую ссылку на форму и состояние загрузки `CmsPasswordResetForm` для поддерева через `executeUseProvide`.
 * @returns Shared form element ref and loading flag / Ссылка на элемент формы и флаг загрузки
 */
export const useCmsPasswordResetForm = (): ReturnType<typeof useCmsPasswordResetFormItem> => useCmsPasswordResetFormItem()
