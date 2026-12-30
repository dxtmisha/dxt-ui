import { computed, type ComputedRef, type Ref } from 'vue'
import {
  executeUseLocal,
  useApiPost,
  type ApiData
} from '@dxtmisha/functional'

import { CmsApiPath } from '../classes/CmsApiPath'
import { useCmsUser } from './useCmsUser'
import type {
  CmsPasswordResetConfirmData,
  CmsPasswordResetConfirmPayload,
  CmsPasswordResetRequestData,
  CmsPasswordResetRequestPayload,
  CmsPasswordResetVerifyData,
  CmsPasswordResetVerifyPayload
} from '../types/user/cmsPasswordResetTypes'

/**
 * Reactive CMS password reset actions and loading states returned by `useCmsPasswordReset` /
 * Реактивные действия сброса пароля CMS и состояния загрузки, возвращаемые `useCmsPasswordReset`
 */
export interface UseCmsPasswordResetReturn {
  /** Whether any password reset request is currently in progress / Выполняется ли сейчас любой запрос сброса пароля */
  passwordResetLoading: ComputedRef<boolean>
  /** Whether the password reset request is in progress / Выполняется ли запрос на отправку кода или ссылки сброса */
  passwordResetRequestLoading: Ref<boolean>
  /** Whether the token/code verification request is in progress / Выполняется ли запрос проверки токена или кода */
  passwordResetVerifyLoading: Ref<boolean>
  /** Whether the password reset confirmation request is in progress / Выполняется ли запрос подтверждения нового пароля */
  passwordResetConfirmLoading: Ref<boolean>
  /** Initiates a password reset via email or SMS / Инициирует сброс пароля через email или SMS */
  requestPasswordReset(payload: CmsPasswordResetRequestPayload): Promise<ApiData<CmsPasswordResetRequestData> | undefined>
  /** Verifies an email reset token or SMS code without consuming it / Проверяет email-токен или SMS-код без расходования */
  verifyPasswordReset(payload: CmsPasswordResetVerifyPayload): Promise<ApiData<CmsPasswordResetVerifyData> | undefined>
  /** Confirms a password reset and refreshes `useCmsUser` on success / Подтверждает сброс пароля и обновляет `useCmsUser` при успехе */
  confirmPasswordReset(payload: CmsPasswordResetConfirmPayload): Promise<ApiData<CmsPasswordResetConfirmData> | undefined>
}

/** Internal request-scoped singleton for CMS password reset actions / Внутренний изолированный по запросу синглтон действий сброса пароля CMS */
const useCmsPasswordResetItem = /* #__PURE__ */ executeUseLocal((): UseCmsPasswordResetReturn => {
  const { resetUser } = useCmsUser()

  /**
   * Refreshes the current user state after password reset confirmation because active sessions are revoked server-side.
   *
   * Обновляет состояние текущего пользователя после подтверждения сброса пароля, так как сервер отзывает активные сессии.
   */
  const actionSuccess = async (): Promise<void> => {
    await resetUser()
  }

  /** Imperative POST request for initiating a password reset / Императивный POST-запрос для инициации сброса пароля */
  const requestMutation = useApiPost<CmsPasswordResetRequestData, CmsPasswordResetRequestPayload>({
    path: CmsApiPath.getUrl('auth:passwordResetRequest')
  })

  /** Imperative POST request for verifying a password reset token or SMS code / Императивный POST-запрос для проверки токена или SMS-кода */
  const verifyMutation = useApiPost<CmsPasswordResetVerifyData, CmsPasswordResetVerifyPayload>({
    path: CmsApiPath.getUrl('auth:passwordResetVerify')
  })

  /** Imperative POST request for confirming a password reset / Императивный POST-запрос для подтверждения сброса пароля */
  const confirmMutation = useApiPost<CmsPasswordResetConfirmData, CmsPasswordResetConfirmPayload>({
    path: CmsApiPath.getUrl('auth:passwordResetConfirm'),
    actionSuccess
  })

  /** Whether any password reset request is currently in progress / Выполняется ли сейчас любой запрос сброса пароля */
  const loading = computed(
    () => requestMutation.loading.value
      || verifyMutation.loading.value
      || confirmMutation.loading.value
  )

  return {
    passwordResetLoading: loading,
    passwordResetRequestLoading: requestMutation.loading,
    passwordResetVerifyLoading: verifyMutation.loading,
    passwordResetConfirmLoading: confirmMutation.loading,
    requestPasswordReset: requestMutation.send,
    verifyPasswordReset: verifyMutation.send,
    confirmPasswordReset: confirmMutation.send
  }
})

/**
 * Scope-isolated reactive composable providing CMS password reset actions (`request`, `verify`, `confirm`)
 * via email and SMS, backed by `useApiPost` and synchronized with `useCmsUser` on confirmation.
 *
 * Изолированный по области видимости реактивный composable для действий сброса пароля CMS (`request`, `verify`, `confirm`)
 * через email и SMS на базе `useApiPost` с синхронизацией состояния `useCmsUser` при подтверждении.
 * @returns Reactive CMS password reset actions and loading states / Реактивные действия сброса пароля CMS и состояния загрузки
 */
export const useCmsPasswordReset = (): ReturnType<typeof useCmsPasswordResetItem> => useCmsPasswordResetItem()
