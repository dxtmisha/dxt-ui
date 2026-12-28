import { ref, useTemplateRef, type ComputedRef, type Ref, type TemplateRef } from 'vue'
import { isApiSuccess, isFilled, isObjectNotArray, isString, type ApiData } from '@dxtmisha/functional'
import { GlobalServer } from '@dxtmisha/functional-basic'

import { CMS_GLOBAL_DEFAULTS } from '../functions/initCms/initCmsGlobal'
import { useCmsAuth } from './useCmsAuth'
import { useCmsUser } from './useCmsUser'

import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import { CmsGlobalKey } from '../types/cmsInitTypes'
import type { CmsUserSession } from '../types/cmsUserTypes'

/** Error code returned by CMS auth API for blocked, suspended, invited, or inactive accounts / Код ошибки CMS auth API для заблокированных, приостановленных, неактивированных или неактивных аккаунтов */
const CMS_AUTH_ERROR_CODE_ACCOUNT_INACTIVE = 'accountInactive'

/** Translation keys for form-level error messages / Ключи переводов для сообщений об ошибках формы */
export type CmsAuthFormErrorKey = 'cms-auth-error' | 'cms-auth-error_blocked'

/** Minimal form ref contract returned by the registered form component / Минимальный контракт ссылки на компонент формы */
export interface CmsAuthFormInstance {
  /** Validates all registered form fields / Проверяет валидность всех полей формы */
  checkValidity?: () => boolean
}

/** Minimal focusable input ref contract / Минимальный контракт ссылки на фокусируемое поле */
export interface CmsAuthFormFieldInstance {
  /** Focuses the underlying field control (`FieldElementInclude` expose) / Устанавливает фокус на элемент управления поля */
  toFocus?: () => void
}

/** Return contract for `useCmsAuthForm` / Возвращаемый контракт `useCmsAuthForm` */
export interface UseCmsAuthFormReturn {
  /** Template ref to the `CmsComponentOutlet` wrapping the form component / Ссылка на `CmsComponentOutlet`, оборачивающий компонент формы */
  authFormElement: TemplateRef<CmsComponentOutletExpose<CmsAuthFormInstance>>
  /** Template ref to the `CmsComponentOutlet` wrapping the identifier input / Ссылка на `CmsComponentOutlet`, оборачивающий поле идентификатора */
  authFormIdentifierElement: TemplateRef<CmsComponentOutletExpose<CmsAuthFormFieldInstance>>
  /** Template ref to the `CmsComponentOutlet` wrapping the password input / Ссылка на `CmsComponentOutlet`, оборачивающий поле пароля */
  authFormPasswordElement: TemplateRef<CmsComponentOutletExpose<CmsAuthFormFieldInstance>>
  /** Email or username input value / Значение поля email или логина */
  authFormIdentifier: Ref<string>
  /** Password input value / Значение поля пароля */
  authFormPassword: Ref<string>
  /** Whether the last login attempt failed / Флаг ошибки последней попытки входа */
  authFormError: Ref<boolean>
  /** Translation key of the active login error message / Ключ перевода активного сообщения об ошибке входа */
  authFormErrorKey: Ref<CmsAuthFormErrorKey>
  /** Whether login submission is currently in progress / Выполняется ли сейчас отправка входа */
  authFormLoading: Ref<boolean>
  /** Whether the user is already authenticated / Авторизован ли пользователь в данный момент */
  isAuthFormAuthenticated: ComputedRef<boolean>
  /** Whether password recovery is enabled in global CMS settings / Доступно ли восстановление пароля в глобальных настройках CMS */
  isAuthFormPasswordResetAvailable: boolean
  /** Updates the identifier input value / Обновляет значение поля идентификатора */
  updateAuthFormIdentifier(value: unknown): void
  /** Updates the password input value / Обновляет значение поля пароля */
  updateAuthFormPassword(value: unknown): void
  /** Validates and submits the authorization form / Проверяет валидность и отправляет форму авторизации */
  submitAuthForm(event?: SubmitEvent): Promise<ApiData<CmsUserSession> | undefined>
}

/**
 * Extracts a machine-readable error code from either an unwrapped or enveloped API error response.
 *
 * Извлекает машиночитаемый код ошибки из развёрнутого или обёрнутого ответа API с ошибкой.
 * @param response API response payload / Данные ответа API
 * @returns Non-empty error code or undefined / Непустой код ошибки или undefined
 */
function resolveAuthErrorCode(response: unknown): string | undefined {
  if (!isObjectNotArray(response)) {
    return undefined
  }

  if (isString(response.code) && isFilled(response.code)) {
    return response.code
  }

  if (
    isObjectNotArray(response.error)
    && isString(response.error.code)
    && isFilled(response.error.code)
  ) {
    return response.error.code
  }

  return undefined
}

/**
 * Encapsulates reactive state, validation, error state, and submit logic for `CmsAuthorizationForm`.
 *
 * Инкапсулирует реактивное состояние, валидацию, состояние ошибки и отправку для `CmsAuthorizationForm`.
 * @returns Reactive form state, template ref, and submit handler / Реактивное состояние формы, ссылка на форму и обработчик отправки
 */
export function useCmsAuthForm(): UseCmsAuthFormReturn {
  const { authLoginLoading, loginAuth } = useCmsAuth()
  const { isUserAuthenticated } = useCmsUser()

  const isPasswordResetEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordReset)
    ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordReset]
  const isPasswordResetEmailEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordResetEmail)
    ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordResetEmail]
  const isPasswordResetSmsEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)
    ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordResetSms]
  const isPasswordResetAvailable = isPasswordResetEnabled
    && (isPasswordResetEmailEnabled || isPasswordResetSmsEnabled)

  /** Template ref to the `CmsComponentOutlet` wrapping the form component / Ссылка на `CmsComponentOutlet`, оборачивающий компонент формы */
  const element = useTemplateRef<CmsComponentOutletExpose<CmsAuthFormInstance>>('formElement')
  /** Template ref to the `CmsComponentOutlet` wrapping the identifier input / Ссылка на `CmsComponentOutlet`, оборачивающий поле идентификатора */
  const identifierElement = useTemplateRef<CmsComponentOutletExpose<CmsAuthFormFieldInstance>>('identifierElement')
  /** Template ref to the `CmsComponentOutlet` wrapping the password input / Ссылка на `CmsComponentOutlet`, оборачивающий поле пароля */
  const passwordElement = useTemplateRef<CmsComponentOutletExpose<CmsAuthFormFieldInstance>>('passwordElement')
  /** Current email or username input value / Текущее значение поля email или логина */
  const identifier = ref('')
  /** Current password input value / Текущее значение поля пароля */
  const password = ref('')
  /** Whether the last login attempt failed / Флаг ошибки последней попытки входа */
  const error = ref(false)
  /** Translation key of the active login error message / Ключ перевода активного сообщения об ошибке входа */
  const errorKey = ref<CmsAuthFormErrorKey>('cms-auth-error')

  /**
   * Updates the identifier input value.
   *
   * Обновляет значение поля идентификатора.
   * @param value Raw value from input update event / Исходное значение из события обновления поля
   */
  const updateIdentifier = (value: unknown): void => {
    identifier.value = String(value ?? '')
  }

  /**
   * Updates the password input value.
   *
   * Обновляет значение поля пароля.
   * @param value Raw value from input update event / Исходное значение из события обновления поля
   */
  const updatePassword = (value: unknown): void => {
    password.value = String(value ?? '')
  }

  /**
   * Validates the form and submits credentials via `useCmsAuth().loginAuth`.
   *
   * Проверяет валидность формы и отправляет учётные данные через `useCmsAuth().loginAuth`.
   * @param event Optional native submit event / Необязательное событие отправки формы
   * @returns API response payload or undefined when submission is skipped / Ответ API или undefined, если отправка пропущена
   */
  const submit = async (event?: SubmitEvent): Promise<ApiData<CmsUserSession> | undefined> => {
    event?.preventDefault()

    if (authLoginLoading.value || isUserAuthenticated.value) {
      return undefined
    }

    const isFormValid = element.value?.getElement()?.checkValidity?.() !== false
    const normalizedIdentifier = identifier.value.trim()

    if (!normalizedIdentifier) {
      identifierElement.value?.getElement()?.toFocus?.()
      return undefined
    }

    if (!password.value) {
      passwordElement.value?.getElement()?.toFocus?.()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    error.value = false
    errorKey.value = 'cms-auth-error'

    const response = await loginAuth({
      identifier: normalizedIdentifier,
      password: password.value
    })

    if (response && isApiSuccess(response) && response.user && response.session) {
      password.value = ''
      return response
    }

    errorKey.value = resolveAuthErrorCode(response) === CMS_AUTH_ERROR_CODE_ACCOUNT_INACTIVE
      ? 'cms-auth-error_blocked'
      : 'cms-auth-error'
    error.value = true
    return response
  }

  return {
    authFormElement: element,
    authFormIdentifierElement: identifierElement,
    authFormPasswordElement: passwordElement,
    authFormIdentifier: identifier,
    authFormPassword: password,
    authFormError: error,
    authFormErrorKey: errorKey,
    authFormLoading: authLoginLoading,
    isAuthFormAuthenticated: isUserAuthenticated,
    isAuthFormPasswordResetAvailable: isPasswordResetAvailable,
    updateAuthFormIdentifier: updateIdentifier,
    updateAuthFormPassword: updatePassword,
    submitAuthForm: submit
  }
}
