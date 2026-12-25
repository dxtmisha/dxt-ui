import { nextTick, ref, useTemplateRef, type ComputedRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide, isApiSuccess, useTimerRef, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormRequestEmail } from './useCmsPasswordResetFormRequestEmail'
import { useCmsPasswordResetFormRequestPhone } from './useCmsPasswordResetFormRequestPhone'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import {
  CmsPasswordResetFormStep,
  type CmsPasswordResetFormRequestExpose
} from '../types/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetRequestData
} from '../types/cmsPasswordResetTypes'

/** Resend delay used when the server does not report one / Пауза повторной отправки, если сервер её не сообщил */
export const CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS = 30 * 60 * 1000

/** Return contract for `useCmsPasswordResetFormRequest` / Возвращаемый контракт `useCmsPasswordResetFormRequest` */
export interface UseCmsPasswordResetFormRequestReturn {
  /** Template ref to the request step subcomponent / Ссылка на подкомпонент шага запроса */
  passwordResetFormRequestStepElement: TemplateRef<CmsPasswordResetFormRequestExpose>
  /** Whether reset instructions were accepted on the latest request / Были ли инструкции сброса приняты в последнем запросе */
  passwordResetFormRequestSent: Ref<boolean>
  /** Time left before another send is allowed, `MM:SS` or empty / Остаток до повторной отправки, `MM:SS` или пусто */
  passwordResetFormResendWait: ComputedRef<string>
  /** Whether the request step currently displays an error / Отображается ли ошибка шага запроса */
  passwordResetFormRequestError: Ref<boolean>
  /** Clears the stored request step error / Сбрасывает сохранённую ошибку шага запроса */
  clearPasswordResetRequestError(): void
  /** Clears the remembered delivery state / Сбрасывает сохранённый статус отправки */
  clearPasswordResetRequestSent(): void
  /** Resends reset instructions for the current channel and identifier / Повторно отправляет инструкции сброса */
  resendPasswordResetForm(): Promise<ApiData<CmsPasswordResetRequestData> | undefined>
  /** Validates and submits the request step / Проверяет и отправляет шаг запроса */
  submitPasswordResetRequestStep(): Promise<ApiData<CmsPasswordResetRequestData> | undefined>
}

/** Internal provide/inject singleton for the `request` step / Внутренний provide/inject-синглтон шага `request` */
const useCmsPasswordResetFormRequestItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormRequestReturn => {
  const { requestPasswordReset } = useCmsPasswordReset()
  const { passwordResetFormLoading } = useCmsPasswordResetForm()
  const {
    nextPasswordResetFormStep,
    setPasswordResetFormStep
  } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const {
    passwordResetFormEmail,
    checkPasswordResetFormEmailValidity,
    focusPasswordResetFormEmail
  } = useCmsPasswordResetFormRequestEmail()
  const {
    resolvePhoneIdentifier,
    checkPasswordResetFormPhoneValidity,
    focusPasswordResetFormPhone
  } = useCmsPasswordResetFormRequestPhone()

  /** Template ref to the request step subcomponent / Ссылка на подкомпонент шага запроса */
  const stepElement = useTemplateRef<CmsPasswordResetFormRequestExpose>('requestStepElement')

  /** Whether the request step failed / Завершился ли шаг запроса ошибкой */
  const error = ref(false)
  /** Whether reset instructions were accepted / Были ли приняты инструкции сброса */
  const sent = ref(false)
  /** Resend cooldown timer / Таймер блокировки повторной отправки */
  const timer = useTimerRef({
    onFinish: () => {
      error.value = false
    }
  })

  /**
   * Focuses the active email or phone input.
   *
   * Устанавливает фокус на активное поле email или телефона.
   */
  const focusField = (): void => {
    if (passwordResetFormChannel.value === CmsPasswordResetChannel.email) {
      focusPasswordResetFormEmail()
      return
    }

    focusPasswordResetFormPhone()
  }

  /**
   * Validates the active email or phone input directly through its component.
   *
   * Проверяет валидность активного поля email или телефона напрямую через компонент.
   * @returns Whether the active field passes validation / Проходит ли активное поле валидацию
   */
  const checkFieldValidity = (): boolean => {
    return passwordResetFormChannel.value === CmsPasswordResetChannel.email
      ? checkPasswordResetFormEmailValidity()
      : checkPasswordResetFormPhoneValidity()
  }

  /**
   * Resolves the active delivery identifier for `request` and `resend`.
   *
   * Возвращает идентификатор получателя для шагов `request` и `resend`.
   * @returns Trimmed email or phone identifier / Очищенный email или номер телефона
   */
  const resolveIdentifier = (): string => {
    return passwordResetFormChannel.value === CmsPasswordResetChannel.email
      ? passwordResetFormEmail.value.trim()
      : resolvePhoneIdentifier()
  }

  /**
   * Handles the API response: updates sent/error state and starts the cooldown timer.
   *
   * Обрабатывает ответ API: обновляет статус отправки/ошибки и запускает таймер блокировки.
   * @param response API response payload / Ответ API
   * @returns Whether the request succeeded / Успешен ли запрос
   */
  const handleResponse = (response: ApiData<CmsPasswordResetRequestData> | undefined): boolean => {
    if (response && isApiSuccess(response)) {
      error.value = false
      sent.value = true
      timer.start(response.data?.resendAfterMs ?? CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS)
      return true
    }

    error.value = true
    const delay = Number(response?.retryAfterMs)

    if (delay > 0) {
      timer.start(delay)
    }

    return false
  }

  /**
   * Clears the stored request step error.
   *
   * Сбрасывает сохранённую ошибку шага запроса.
   */
  const clearError = (): void => {
    error.value = false
  }

  /**
   * Clears the remembered delivery state.
   *
   * Сбрасывает сохранённый статус отправки.
   */
  const clearRequestSent = (): void => {
    sent.value = false
  }

  /**
   * Resends password reset instructions for the currently selected channel and identifier.
   *
   * Повторно отправляет инструкции сброса пароля для выбранного канала и идентификатора.
   * @returns API response payload or undefined when skipped / Ответ API или undefined, если отправка пропущена
   */
  const resend = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
    if (passwordResetFormLoading.value) {
      return undefined
    }

    const identifier = resolveIdentifier()

    if (!identifier) {
      setPasswordResetFormStep(CmsPasswordResetFormStep.request)
      await nextTick()
      focusField()
      return undefined
    }

    if (timer.isActive.value) {
      return undefined
    }

    const response = await requestPasswordReset({
      channel: passwordResetFormChannel.value,
      identifier
    })

    handleResponse(response)
    return response
  }

  /**
   * Validates and submits the password reset initiation step.
   *
   * Проверяет и отправляет шаг инициации сброса пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitStep = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
    const identifier = resolveIdentifier()

    if (!identifier) {
      focusField()
      return undefined
    }

    if (!checkFieldValidity() || timer.isActive.value) {
      return undefined
    }

    const response = await requestPasswordReset({
      channel: passwordResetFormChannel.value,
      identifier
    })

    if (handleResponse(response)) {
      nextPasswordResetFormStep()
    }

    return response
  }

  return {
    passwordResetFormRequestStepElement: stepElement,
    passwordResetFormRequestSent: sent,
    passwordResetFormResendWait: timer.format,
    passwordResetFormRequestError: error,
    clearPasswordResetRequestError: clearError,
    clearPasswordResetRequestSent: clearRequestSent,
    resendPasswordResetForm: resend,
    submitPasswordResetRequestStep: submitStep
  }
})

/**
 * Manages the `request` step of `CmsPasswordResetForm` via `executeUseProvide`: resend cooldown timer,
 * request submission, and resending.
 *
 * Управляет шагом `request` формы `CmsPasswordResetForm` через `executeUseProvide`: таймером повторной отправки,
 * отправкой запроса и повторным запросом.
 * @returns Request step state and handlers / Состояние и обработчики шага запроса
 */
export const useCmsPasswordResetFormRequest = (): ReturnType<typeof useCmsPasswordResetFormRequestItem> => useCmsPasswordResetFormRequestItem()
