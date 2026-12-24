import { computed, getCurrentScope, nextTick, onScopeDispose, ref, useTemplateRef, type ComputedRef, type Ref, type TemplateRef } from 'vue'
import { executeUseProvide, isApiSuccess, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep,
  type CmsPasswordResetRequestStepExpose
} from '../types/cmsPasswordResetFormTypes'
import type { CmsPasswordResetRequestData } from '../types/cmsPasswordResetTypes'

/** Resend delay used when the server does not report one / Пауза повторной отправки, если сервер её не сообщил */
export const CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS = 30 * 60 * 1000

/** Return contract for `useCmsPasswordResetFormRequest` / Возвращаемый контракт `useCmsPasswordResetFormRequest` */
export interface UseCmsPasswordResetFormRequestReturn {
  /** Template ref to the request step subcomponent / Ссылка на подкомпонент шага запроса */
  passwordResetFormRequestStepElement: TemplateRef<CmsPasswordResetRequestStepExpose>
  /** Email input value / Значение поля email */
  passwordResetFormEmail: Ref<string>
  /** Formatted phone input value / Отформатированное значение поля телефона */
  passwordResetFormPhone: Ref<string>
  /** Normalized E.164 phone value / Нормализованное E.164 значение телефона */
  passwordResetFormPhoneE164: Ref<string>
  /** Whether reset instructions were accepted on the latest request / Были ли инструкции сброса приняты в последнем запросе */
  passwordResetFormRequestSent: ComputedRef<boolean>
  /** Time left before the current identifier accepts another send, `MM:SS` or empty / Остаток до повторной отправки, `MM:SS` или пусто */
  passwordResetFormResendWait: ComputedRef<string>
  /** Whether an SMS code was already sent to the current phone / Отправлен ли уже SMS-код на текущий номер */
  isPasswordResetFormPhoneCodeSent: ComputedRef<boolean>
  /** Resolves the phone identifier preferring E.164 / Возвращает идентификатор телефона с приоритетом E.164 */
  resolvePhoneIdentifier(): string
  /** Updates the email input value / Обновляет значение поля email */
  updatePasswordResetFormEmail(value: unknown): void
  /** Updates the formatted phone input value / Обновляет отформатированное значение поля телефона */
  updatePasswordResetFormPhone(value: unknown): void
  /** Updates the normalized E.164 phone value / Обновляет нормализованное E.164 значение телефона */
  updatePasswordResetFormPhoneE164(value: unknown): void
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
  const {
    passwordResetFormElement,
    passwordResetFormStep,
    passwordResetFormError,
    passwordResetFormErrorKey,
    passwordResetFormLoading,
    clearPasswordResetFormAlerts,
    setPasswordResetFormError
  } = useCmsPasswordResetForm()
  const {
    passwordResetFormChannel,
    isPasswordResetFormEmailChannel
  } = useCmsPasswordResetFormChannel()

  /** Template ref to the request step subcomponent / Ссылка на подкомпонент шага запроса */
  const passwordResetFormRequestStepElement = useTemplateRef<CmsPasswordResetRequestStepExpose>('requestStepElement')

  /** Email input value / Значение поля email */
  const passwordResetFormEmail = ref('')
  /** Formatted phone input value / Отформатированное значение поля телефона */
  const passwordResetFormPhone = ref('')
  /** Normalized E.164 phone value / Нормализованное E.164 значение телефона */
  const passwordResetFormPhoneE164 = ref('')
  /** Channel and identifier of the latest accepted send / Канал и получатель последней принятой отправки */
  const passwordResetFormSentKey = ref('')
  /** Moment each channel and identifier is locked until / До какого момента заблокирован каждый получатель */
  const resendLocks = ref<Record<string, number>>({})
  /** Current time of the countdown / Текущее время обратного отсчёта */
  const resendClock = ref(0)
  /** Countdown interval, running only while a lock is active / Интервал отсчёта, работает только при активной блокировке */
  let resendTimer: ReturnType<typeof setInterval> | undefined

  /**
   * Resolves the phone identifier preferring normalized E.164 output.
   *
   * Возвращает идентификатор телефона с приоритетом нормализованного формата E.164.
   * @returns Trimmed phone identifier / Очищенный идентификатор телефона
   */
  const resolvePhoneIdentifier = (): string => {
    return passwordResetFormPhoneE164.value.trim() || passwordResetFormPhone.value.trim()
  }

  /**
   * Resolves the active delivery identifier for `request` and `resend`.
   *
   * Возвращает идентификатор получателя для шагов `request` и `resend`.
   * @returns Trimmed email or phone identifier / Очищенный email или номер телефона
   */
  const resolveRequestIdentifier = (): string => {
    return isPasswordResetFormEmailChannel.value
      ? passwordResetFormEmail.value.trim()
      : resolvePhoneIdentifier()
  }

  /**
   * Builds the lock key of the active channel and identifier.
   *
   * Формирует ключ блокировки для текущего канала и получателя.
   * @returns Lock key / Ключ блокировки
   */
  const resolveResendLockKey = (): string => (
    `${passwordResetFormChannel.value}:${resolveRequestIdentifier().toLowerCase()}`
  )

  /** Whether the current identifier already received instructions / Получал ли уже текущий получатель инструкции */
  const passwordResetFormRequestSent = computed(() => (
    passwordResetFormSentKey.value === resolveResendLockKey()
  ))

  /** Whether the current phone already received an SMS code / Получал ли текущий номер SMS-код */
  const isPasswordResetFormPhoneCodeSent = computed(() => (
    !isPasswordResetFormEmailChannel.value && passwordResetFormRequestSent.value
  ))

  /** Countdown for the active identifier / Обратный отсчёт для текущего получателя */
  const passwordResetFormResendWait = computed(() => {
    const seconds = Math.ceil(((resendLocks.value[resolveResendLockKey()] ?? 0) - resendClock.value) / 1000)

    if (seconds <= 0) {
      return ''
    }

    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  })

  /**
   * Stops the countdown interval.
   *
   * Останавливает интервал отсчёта.
   */
  const stopResendTimer = (): void => {
    clearInterval(resendTimer)
    resendTimer = undefined
  }

  /**
   * Advances the countdown and removes the lock error once it expires.
   *
   * Продвигает отсчёт и убирает ошибку блокировки после её окончания.
   */
  const updateResendClock = (): void => {
    resendClock.value = Date.now()

    if (
      passwordResetFormErrorKey.value === CmsPasswordResetFormErrorKey.resendLocked
      && !passwordResetFormResendWait.value
    ) {
      passwordResetFormError.value = false
    }

    if (Object.values(resendLocks.value).every(until => until <= resendClock.value)) {
      stopResendTimer()
    }
  }

  /**
   * Locks further sends for the active identifier.
   *
   * Блокирует повторную отправку для текущего получателя.
   * @param delay Lock duration in milliseconds / Длительность блокировки в миллисекундах
   */
  const lockResend = (delay: number): void => {
    resendClock.value = Date.now()
    resendLocks.value = {
      ...resendLocks.value,
      [resolveResendLockKey()]: resendClock.value + delay
    }
    resendTimer ??= setInterval(updateResendClock, 1000)
  }

  if (getCurrentScope()) {
    onScopeDispose(stopResendTimer)
  }

  /**
   * Remembers a successfully requested delivery.
   *
   * Запоминает успешно запрошенную отправку.
   * @param delay Delay before the next send / Пауза до следующей отправки
   */
  const markRequestSent = (delay = CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS): void => {
    passwordResetFormSentKey.value = resolveResendLockKey()
    lockResend(delay)
  }

  /**
   * Reports a rejected send, starting the countdown when the server says how long to wait.
   *
   * Сообщает об отклонённой отправке и запускает отсчёт, если сервер сообщил время ожидания.
   * @param response Rejected API response / Отклонённый ответ API
   */
  const setRequestError = (response: unknown): void => {
    const delay = Number((response as { retryAfterMs?: unknown } | undefined)?.retryAfterMs)

    if (delay > 0) {
      lockResend(delay)
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.resendLocked)
      return
    }

    setPasswordResetFormError(CmsPasswordResetFormErrorKey.request)
  }

  /**
   * Updates the email input value.
   *
   * Обновляет значение поля email.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormEmail = (value: unknown): void => {
    passwordResetFormEmail.value = String(value ?? '')
  }

  /**
   * Updates the formatted phone input value.
   *
   * Обновляет отформатированное значение поля телефона.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormPhone = (value: unknown): void => {
    passwordResetFormPhone.value = String(value ?? '')
  }

  /**
   * Updates the normalized E.164 phone value.
   *
   * Обновляет нормализованное E.164 значение телефона.
   * @param value Raw E.164 value emitted by `input-phone` / Исходное E.164 значение из `input-phone`
   */
  const updatePasswordResetFormPhoneE164 = (value: unknown): void => {
    passwordResetFormPhoneE164.value = String(value ?? '')
  }

  /**
   * Clears the remembered delivery state.
   *
   * Сбрасывает сохранённый статус отправки.
   */
  const clearPasswordResetRequestSent = (): void => {
    passwordResetFormSentKey.value = ''
  }

  /**
   * Resends password reset instructions for the currently selected channel and identifier.
   *
   * Повторно отправляет инструкции сброса пароля для выбранного канала и идентификатора.
   * @returns API response payload or undefined when skipped / Ответ API или undefined, если отправка пропущена
   */
  const resendPasswordResetForm = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
    if (passwordResetFormLoading.value) {
      return undefined
    }

    const identifier = resolveRequestIdentifier()

    if (!identifier) {
      passwordResetFormStep.value = CmsPasswordResetFormStep.request
      await nextTick()
      passwordResetFormRequestStepElement.value?.focusField()
      return undefined
    }

    if (passwordResetFormResendWait.value) {
      return undefined
    }

    const response = await requestPasswordReset({
      channel: passwordResetFormChannel.value,
      identifier
    })

    if (response && isApiSuccess(response)) {
      clearPasswordResetFormAlerts()
      markRequestSent(response.data?.resendAfterMs)
      return response
    }

    setRequestError(response)
    return response
  }

  /**
   * Validates and submits the password reset initiation step.
   *
   * Проверяет и отправляет шаг инициации сброса пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitPasswordResetRequestStep = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false
    const identifier = resolveRequestIdentifier()

    if (!identifier) {
      passwordResetFormRequestStepElement.value?.focusField()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    if (passwordResetFormResendWait.value) {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.resendLocked)
      return undefined
    }

    const response = await requestPasswordReset({
      channel: passwordResetFormChannel.value,
      identifier
    })

    if (response && isApiSuccess(response)) {
      clearPasswordResetFormAlerts()
      markRequestSent(response.data?.resendAfterMs)
      passwordResetFormStep.value = CmsPasswordResetFormStep.verify
      return response
    }

    setRequestError(response)
    return response
  }

  return {
    passwordResetFormRequestStepElement,
    passwordResetFormEmail,
    passwordResetFormPhone,
    passwordResetFormPhoneE164,
    passwordResetFormRequestSent,
    passwordResetFormResendWait,
    isPasswordResetFormPhoneCodeSent,
    resolvePhoneIdentifier,
    updatePasswordResetFormEmail,
    updatePasswordResetFormPhone,
    updatePasswordResetFormPhoneE164,
    clearPasswordResetRequestSent,
    resendPasswordResetForm,
    submitPasswordResetRequestStep
  }
})

/**
 * Manages the `request` step of `CmsPasswordResetForm` via `executeUseProvide`: contact inputs,
 * resend cooldown timer, request submission, and resending.
 *
 * Управляет шагом `request` формы `CmsPasswordResetForm` через `executeUseProvide`: полями контактов,
 * таймером повторной отправки, отправкой запроса и повторным запросом.
 * @returns Request step state and handlers / Состояние и обработчики шага запроса
 */
export const useCmsPasswordResetFormRequest = (): ReturnType<typeof useCmsPasswordResetFormRequestItem> => useCmsPasswordResetFormRequestItem()
