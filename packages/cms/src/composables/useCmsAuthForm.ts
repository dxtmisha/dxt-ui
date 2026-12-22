import { ref, useTemplateRef, type Ref, type TemplateRef } from 'vue'
import { isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsAuth } from './useCmsAuth'
import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import type { CmsUserSession } from '../types/cmsUserTypes'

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
  /** Whether login submission is currently in progress / Выполняется ли сейчас отправка входа */
  authFormLoading: Ref<boolean>
  /** Updates the identifier input value / Обновляет значение поля идентификатора */
  updateAuthFormIdentifier(value: unknown): void
  /** Updates the password input value / Обновляет значение поля пароля */
  updateAuthFormPassword(value: unknown): void
  /** Validates and submits the authorization form / Проверяет валидность и отправляет форму авторизации */
  submitAuthForm(event?: SubmitEvent): Promise<ApiData<CmsUserSession> | undefined>
}

/**
 * Encapsulates reactive state, validation, error state, and submit logic for `CmsAuthorizationForm`.
 *
 * Инкапсулирует реактивное состояние, валидацию, состояние ошибки и отправку для `CmsAuthorizationForm`.
 * @returns Reactive form state, template ref, and submit handler / Реактивное состояние формы, ссылка на форму и обработчик отправки
 */
export function useCmsAuthForm(): UseCmsAuthFormReturn {
  const { authLoginLoading, loginAuth } = useCmsAuth()

  /** Template ref to the `CmsComponentOutlet` wrapping the form component / Ссылка на `CmsComponentOutlet`, оборачивающий компонент формы */
  const authFormElement = useTemplateRef<CmsComponentOutletExpose<CmsAuthFormInstance>>('formElement')
  /** Template ref to the `CmsComponentOutlet` wrapping the identifier input / Ссылка на `CmsComponentOutlet`, оборачивающий поле идентификатора */
  const authFormIdentifierElement = useTemplateRef<CmsComponentOutletExpose<CmsAuthFormFieldInstance>>('identifierElement')
  /** Template ref to the `CmsComponentOutlet` wrapping the password input / Ссылка на `CmsComponentOutlet`, оборачивающий поле пароля */
  const authFormPasswordElement = useTemplateRef<CmsComponentOutletExpose<CmsAuthFormFieldInstance>>('passwordElement')
  /** Current email or username input value / Текущее значение поля email или логина */
  const authFormIdentifier = ref('')
  /** Current password input value / Текущее значение поля пароля */
  const authFormPassword = ref('')
  /** Whether the last login attempt failed / Флаг ошибки последней попытки входа */
  const authFormError = ref(false)

  /**
   * Updates the identifier input value.
   *
   * Обновляет значение поля идентификатора.
   * @param value Raw value from input update event / Исходное значение из события обновления поля
   */
  const updateAuthFormIdentifier = (value: unknown): void => {
    authFormIdentifier.value = String(value ?? '')
  }

  /**
   * Updates the password input value.
   *
   * Обновляет значение поля пароля.
   * @param value Raw value from input update event / Исходное значение из события обновления поля
   */
  const updateAuthFormPassword = (value: unknown): void => {
    authFormPassword.value = String(value ?? '')
  }

  /**
   * Validates the form and submits credentials via `useCmsAuth().loginAuth`.
   *
   * Проверяет валидность формы и отправляет учётные данные через `useCmsAuth().loginAuth`.
   * @param event Optional native submit event / Необязательное событие отправки формы
   * @returns API response payload or undefined when submission is skipped / Ответ API или undefined, если отправка пропущена
   */
  const submitAuthForm = async (event?: SubmitEvent): Promise<ApiData<CmsUserSession> | undefined> => {
    event?.preventDefault()

    if (authLoginLoading.value) {
      return undefined
    }

    const isFormValid = authFormElement.value?.getElement()?.checkValidity?.() !== false
    const normalizedIdentifier = authFormIdentifier.value.trim()

    if (!normalizedIdentifier) {
      authFormIdentifierElement.value?.getElement()?.toFocus?.()
      return undefined
    }

    if (!authFormPassword.value) {
      authFormPasswordElement.value?.getElement()?.toFocus?.()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    authFormError.value = false

    const response = await loginAuth({
      identifier: normalizedIdentifier,
      password: authFormPassword.value
    })

    if (response && isApiSuccess(response) && response.data) {
      authFormPassword.value = ''
      return response
    }

    authFormError.value = true
    return response
  }

  return {
    authFormElement,
    authFormIdentifierElement,
    authFormPasswordElement,
    authFormIdentifier,
    authFormPassword,
    authFormError,
    authFormLoading: authLoginLoading,
    updateAuthFormIdentifier,
    updateAuthFormPassword,
    submitAuthForm
  }
}
