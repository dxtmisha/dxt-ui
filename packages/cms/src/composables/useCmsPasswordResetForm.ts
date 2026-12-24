import { computed, ref, useTemplateRef, type ComputedRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'
import { isArray } from '@dxtmisha/functional-basic'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep,
  type CmsPasswordResetFormInstance
} from '../types/cmsPasswordResetFormTypes'
import { CmsPasswordResetChannel } from '../types/cmsPasswordResetTypes'

export { CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH } from './useCmsPasswordResetFormConfirm'
export { CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS } from './useCmsPasswordResetFormRequest'
export { CMS_PASSWORD_RESET_SMS_CODE_LENGTH } from './useCmsPasswordResetFormVerify'

/** Return contract for `useCmsPasswordResetForm` / Возвращаемый контракт `useCmsPasswordResetForm` */
export interface UseCmsPasswordResetFormReturn {
  /** Template ref to the `CmsComponentOutlet` wrapping the form component / Ссылка на `CmsComponentOutlet`, оборачивающий форму */
  passwordResetFormElement: TemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormInstance>>
  /** Current step of the password reset flow / Текущий шаг сценария сброса пароля */
  passwordResetFormStep: Ref<CmsPasswordResetFormStep>
  /** Selected delivery channel / Выбранный канал доставки */
  passwordResetFormChannel: Ref<CmsPasswordResetChannel>
  /** Whether the form currently displays an error alert / Отображается ли сейчас сообщение об ошибке */
  passwordResetFormError: Ref<boolean>
  /** Translation key of the active error message / Ключ перевода активного сообщения об ошибке */
  passwordResetFormErrorKey: Ref<CmsPasswordResetFormErrorKey>
  /** Whether any password reset request is currently running / Выполняется ли сейчас любой запрос сброса пароля */
  passwordResetFormLoading: ComputedRef<boolean>
  /** Whether email delivery channel is active / Активен ли канал доставки email */
  isPasswordResetFormEmailChannel: ComputedRef<boolean>
  /** Whether SMS delivery channel is active / Активен ли канал доставки SMS */
  isPasswordResetFormSmsChannel: ComputedRef<boolean>
  /** Whether the current step is `'request'` / Является ли текущим шагом `'request'` */
  isPasswordResetFormRequestStep: ComputedRef<boolean>
  /** Whether the current step is `'verify'` / Является ли текущим шагом `'verify'` */
  isPasswordResetFormVerifyStep: ComputedRef<boolean>
  /** Whether the current step is `'confirm'` / Является ли текущим шагом `'confirm'` */
  isPasswordResetFormConfirmStep: ComputedRef<boolean>
  /** Whether the current step is `'success'` / Является ли текущим шагом `'success'` */
  isPasswordResetFormSuccessStep: ComputedRef<boolean>
  /** Sets the error banner state and translation key / Устанавливает состояние ошибки и ключ перевода */
  setPasswordResetFormError(errorKey: CmsPasswordResetFormErrorKey): void
  /** Clears transient alert banners / Очищает временные баннеры */
  clearPasswordResetFormAlerts(): void
  /** Updates the selected delivery channel / Обновляет выбранный канал доставки */
  updatePasswordResetFormChannel(value: unknown): void
  /** Moves directly to the verification step / Переводит форму сразу на шаг проверки */
  openPasswordResetFormVerify(): void
  /** Forcibly switches the form to the given step / Принудительно переключает форму на указанный шаг */
  forcePasswordResetFormStep(step: CmsPasswordResetFormStep): void
}

/**
 * Checks whether the provided value is a supported password reset channel.
 *
 * Проверяет, является ли переданное значение поддерживаемым каналом сброса пароля.
 * @param value Raw selection value / Исходное выбранное значение
 * @returns Narrowed channel value or undefined / Суженное значение канала или undefined
 */
function resolveChannel(value: unknown): CmsPasswordResetChannel | undefined {
  const candidate = isArray(value) ? value[0] : value

  if (candidate === CmsPasswordResetChannel.email || candidate === CmsPasswordResetChannel.sms) {
    return candidate
  }

  return undefined
}

/** Internal provide/inject singleton for shared `CmsPasswordResetForm` state / Внутренний provide/inject-синглтон общего состояния `CmsPasswordResetForm` */
const useCmsPasswordResetFormItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormReturn => {
  const { passwordResetLoading } = useCmsPasswordReset()

  /** Template ref to the `CmsComponentOutlet` wrapping the form / Ссылка на `CmsComponentOutlet`, оборачивающий форму */
  const passwordResetFormElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormInstance>>('formElement')

  /** Current step of the reset flow / Текущий шаг сценария сброса */
  const passwordResetFormStep = ref<CmsPasswordResetFormStep>(CmsPasswordResetFormStep.request)
  /** Selected delivery channel / Выбранный канал доставки */
  const passwordResetFormChannel = ref<CmsPasswordResetChannel>(CmsPasswordResetChannel.email)
  /** Whether an error alert is visible / Отображается ли сообщение об ошибке */
  const passwordResetFormError = ref(false)
  /** Translation key of the active error alert / Ключ перевода активной ошибки */
  const passwordResetFormErrorKey = ref<CmsPasswordResetFormErrorKey>(CmsPasswordResetFormErrorKey.request)

  /** Whether email delivery channel is active / Активен ли канал доставки email */
  const isPasswordResetFormEmailChannel = computed(() => passwordResetFormChannel.value === CmsPasswordResetChannel.email)
  /** Whether SMS delivery channel is active / Активен ли канал доставки SMS */
  const isPasswordResetFormSmsChannel = computed(() => passwordResetFormChannel.value === CmsPasswordResetChannel.sms)
  /** Whether the active step is `'request'` / Активен ли шаг `'request'` */
  const isPasswordResetFormRequestStep = computed(() => passwordResetFormStep.value === CmsPasswordResetFormStep.request)
  /** Whether the active step is `'verify'` / Активен ли шаг `'verify'` */
  const isPasswordResetFormVerifyStep = computed(() => passwordResetFormStep.value === CmsPasswordResetFormStep.verify)
  /** Whether the active step is `'confirm'` / Активен ли шаг `'confirm'` */
  const isPasswordResetFormConfirmStep = computed(() => passwordResetFormStep.value === CmsPasswordResetFormStep.confirm)
  /** Whether the active step is `'success'` / Активен ли шаг `'success'` */
  const isPasswordResetFormSuccessStep = computed(() => passwordResetFormStep.value === CmsPasswordResetFormStep.success)

  /**
   * Sets the error banner state and translation key.
   *
   * Устанавливает состояние ошибки и ключ перевода сообщения.
   * @param errorKey Translation key for the error banner / Ключ перевода баннера ошибки
   */
  const setPasswordResetFormError = (errorKey: CmsPasswordResetFormErrorKey): void => {
    passwordResetFormErrorKey.value = errorKey
    passwordResetFormError.value = true
  }

  /**
   * Clears transient alert banners.
   *
   * Очищает временные баннеры уведомлений и ошибок.
   */
  const clearPasswordResetFormAlerts = (): void => {
    passwordResetFormError.value = false
  }

  /**
   * Updates the selected delivery channel while preserving entered contact details.
   *
   * Обновляет выбранный канал доставки, сохраняя введённые контактные данные.
   * @param value Raw selection value from `segment-control` / Исходное значение выбора из `segment-control`
   */
  const updatePasswordResetFormChannel = (value: unknown): void => {
    if (passwordResetLoading.value) {
      return
    }

    const nextChannel = resolveChannel(value)

    if (!nextChannel || nextChannel === passwordResetFormChannel.value) {
      return
    }

    passwordResetFormChannel.value = nextChannel
    clearPasswordResetFormAlerts()
  }

  /**
   * Opens the verification step directly for users who already hold a token or code.
   *
   * Переводит форму напрямую на шаг проверки для пользователей с уже полученным токеном или кодом.
   */
  const openPasswordResetFormVerify = (): void => {
    if (passwordResetLoading.value) {
      return
    }

    clearPasswordResetFormAlerts()
    passwordResetFormStep.value = CmsPasswordResetFormStep.verify
  }

  /**
   * Forcibly switches the form to the given step, bypassing validation and the loading guard.
   *
   * Принудительно переключает форму на указанный шаг без проверки полей и блокировки на время загрузки.
   * @param step Target step / Целевой шаг
   */
  const forcePasswordResetFormStep = (step: CmsPasswordResetFormStep): void => {
    clearPasswordResetFormAlerts()
    passwordResetFormStep.value = step
  }

  return {
    passwordResetFormElement,
    passwordResetFormStep,
    passwordResetFormChannel,
    passwordResetFormError,
    passwordResetFormErrorKey,
    passwordResetFormLoading: passwordResetLoading,
    isPasswordResetFormEmailChannel,
    isPasswordResetFormSmsChannel,
    isPasswordResetFormRequestStep,
    isPasswordResetFormVerifyStep,
    isPasswordResetFormConfirmStep,
    isPasswordResetFormSuccessStep,
    setPasswordResetFormError,
    clearPasswordResetFormAlerts,
    updatePasswordResetFormChannel,
    openPasswordResetFormVerify,
    forcePasswordResetFormStep
  }
})

/**
 * Provides shared step, channel, and alert state for `CmsPasswordResetForm` across its subtree via `executeUseProvide`.
 *
 * Предоставляет общее состояние шага, канала и ошибок `CmsPasswordResetForm` для поддерева через `executeUseProvide`.
 * @returns Shared form state and navigation helpers / Общее состояние формы и вспомогательные действия
 */
export const useCmsPasswordResetForm = (): ReturnType<typeof useCmsPasswordResetFormItem> => useCmsPasswordResetFormItem()
