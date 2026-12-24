import { computed, getCurrentScope, nextTick, onScopeDispose, ref, useTemplateRef, type ComputedRef, type Ref, type TemplateRef } from 'vue'
import { isApiSuccess, type ApiData } from '@dxtmisha/functional'
import { isArray } from '@dxtmisha/functional-basic'

import { useCmsPasswordReset } from './useCmsPasswordReset'
import type { CmsComponentOutletExpose } from '../types/cmsComponentOutletTypes'
import type {
  CmsPasswordResetChannel,
  CmsPasswordResetConfirmData,
  CmsPasswordResetRequestData,
  CmsPasswordResetVerifyData
} from '../types/cmsPasswordResetTypes'

/** Default SMS verification code digit length / Длина цифрового SMS-кода подтверждения по умолчанию */
export const CMS_PASSWORD_RESET_SMS_CODE_LENGTH = 6

/** Default minimum length for the new password / Минимальная длина нового пароля по умолчанию */
export const CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH = 8

/** Resend delay used when the server does not report one / Пауза повторной отправки, если сервер её не сообщил */
export const CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS = 30 * 60 * 1000

/** Steps supported by `CmsPasswordResetForm` / Шаги, поддерживаемые `CmsPasswordResetForm` */
export type CmsPasswordResetFormStep = 'request' | 'verify' | 'confirm' | 'success'

/** Translation keys for form-level error messages / Ключи переводов для сообщений об ошибках формы */
export type CmsPasswordResetFormErrorKey =
  | 'cms-password_reset-error_request'
  | 'cms-password_reset-error_verify'
  | 'cms-password_reset-error_confirm'
  | 'cms-password_reset-error_password_mismatch'
  | 'cms-password_reset-error_resend_locked'

/** Minimal form ref contract returned by the registered form component / Минимальный контракт ссылки на компонент формы */
export interface CmsPasswordResetFormInstance {
  /** Validates all registered form fields / Проверяет валидность всех зарегистрированных полей формы */
  checkValidity?: () => boolean
}

/** Minimal focusable field ref contract / Минимальный контракт ссылки на фокусируемое поле */
export interface CmsPasswordResetFormFieldInstance {
  /** Focuses the underlying field control / Устанавливает фокус на элемент управления поля */
  toFocus?: () => void
}

/** Exposed focus API for `CmsPasswordResetRequestStep` / Экспортируемый API фокуса `CmsPasswordResetRequestStep` */
export interface CmsPasswordResetRequestStepExpose {
  /** Focuses the active email or phone input / Устанавливает фокус на активное поле email или телефона */
  focusField(): void
}

/** Exposed focus API for `CmsPasswordResetVerifyStep` / Экспортируемый API фокуса `CmsPasswordResetVerifyStep` */
export interface CmsPasswordResetVerifyStepExpose {
  /** Focuses the email token input / Устанавливает фокус на поле токена email */
  focusToken(): void
  /** Focuses the phone input / Устанавливает фокус на поле телефона */
  focusPhone(): void
  /** Focuses the SMS code input / Устанавливает фокус на поле SMS-кода */
  focusCode(): void
}

/** Exposed focus API for `CmsPasswordResetConfirmStep` / Экспортируемый API фокуса `CmsPasswordResetConfirmStep` */
export interface CmsPasswordResetConfirmStepExpose {
  /** Focuses the new password input / Устанавливает фокус на поле нового пароля */
  focusPassword(): void
  /** Focuses the confirm password input / Устанавливает фокус на поле подтверждения пароля */
  focusPasswordConfirm(): void
}

/** Return contract for `useCmsPasswordResetForm` / Возвращаемый контракт `useCmsPasswordResetForm` */
export interface UseCmsPasswordResetFormReturn {
  /** Template ref to the `CmsComponentOutlet` wrapping the form component / Ссылка на `CmsComponentOutlet`, оборачивающий форму */
  passwordResetFormElement: TemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormInstance>>
  /** Template ref to the request step subcomponent / Ссылка на подкомпонент шага запроса */
  passwordResetFormRequestStepElement: TemplateRef<CmsPasswordResetRequestStepExpose>
  /** Template ref to the verify step subcomponent / Ссылка на подкомпонент шага проверки */
  passwordResetFormVerifyStepElement: TemplateRef<CmsPasswordResetVerifyStepExpose>
  /** Template ref to the confirm step subcomponent / Ссылка на подкомпонент шага подтверждения */
  passwordResetFormConfirmStepElement: TemplateRef<CmsPasswordResetConfirmStepExpose>
  /** Current step of the password reset flow / Текущий шаг сценария сброса пароля */
  passwordResetFormStep: Ref<CmsPasswordResetFormStep>
  /** Selected delivery channel (`'email'` or `'sms'`) / Выбранный канал доставки (`'email'` или `'sms'`) */
  passwordResetFormChannel: Ref<CmsPasswordResetChannel>
  /** Email input value / Значение поля email */
  passwordResetFormEmail: Ref<string>
  /** Formatted phone input value / Отформатированное значение поля телефона */
  passwordResetFormPhone: Ref<string>
  /** Normalized E.164 phone value emitted by `input-phone` / Нормализованное E.164 значение телефона из `input-phone` */
  passwordResetFormPhoneE164: Ref<string>
  /** Email reset token input value / Значение поля токена сброса email */
  passwordResetFormToken: Ref<string>
  /** SMS verification code input value / Значение поля SMS-кода подтверждения */
  passwordResetFormCode: Ref<string>
  /** New password input value / Значение поля нового пароля */
  passwordResetFormPassword: Ref<string>
  /** New password confirmation input value / Значение поля подтверждения нового пароля */
  passwordResetFormPasswordConfirm: Ref<string>
  /** Whether the form currently displays an error alert / Отображается ли сейчас сообщение об ошибке */
  passwordResetFormError: Ref<boolean>
  /** Translation key of the active error message / Ключ перевода активного сообщения об ошибке */
  passwordResetFormErrorKey: Ref<CmsPasswordResetFormErrorKey>
  /** Whether reset instructions were accepted on the latest request / Были ли инструкции сброса приняты в последнем запросе */
  passwordResetFormRequestSent: ComputedRef<boolean>
  /** Time left before the current identifier accepts another send, `MM:SS` or empty / Сколько осталось до повторной отправки, `MM:SS` или пусто */
  passwordResetFormResendWait: ComputedRef<string>
  /** Whether an SMS code was already sent to the current phone / Отправлен ли уже SMS-код на текущий номер */
  isPasswordResetFormPhoneCodeSent: ComputedRef<boolean>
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
  /** Updates the selected delivery channel / Обновляет выбранный канал доставки */
  updatePasswordResetFormChannel(value: unknown): void
  /** Updates the email input value / Обновляет значение поля email */
  updatePasswordResetFormEmail(value: unknown): void
  /** Updates the phone input value / Обновляет значение поля телефона */
  updatePasswordResetFormPhone(value: unknown): void
  /** Updates the E.164 phone value / Обновляет E.164 значение телефона */
  updatePasswordResetFormPhoneE164(value: unknown): void
  /** Updates the email reset token value / Обновляет значение токена сброса email */
  updatePasswordResetFormToken(value: unknown): void
  /** Updates the SMS verification code value / Обновляет значение SMS-кода подтверждения */
  updatePasswordResetFormCode(value: unknown): void
  /** Updates the new password input value / Обновляет значение поля нового пароля */
  updatePasswordResetFormPassword(value: unknown): void
  /** Updates the confirm password input value / Обновляет значение поля подтверждения пароля */
  updatePasswordResetFormPasswordConfirm(value: unknown): void
  /** Moves directly to the verification step / Переводит форму сразу на шаг проверки */
  openPasswordResetFormVerify(): void
  /** Forcibly switches the form to the given step / Принудительно переключает форму на указанный шаг */
  forcePasswordResetFormStep(step: CmsPasswordResetFormStep): void
  /** Navigates back to the previous step / Возвращает форму на предыдущий шаг */
  goBackPasswordResetForm(): void
  /** Resends reset instructions for the current channel and identifier / Повторно отправляет инструкции сброса для текущего канала */
  resendPasswordResetForm(): Promise<ApiData<CmsPasswordResetRequestData> | undefined>
  /** Resets sensitive fields and returns to the initial step / Очищает чувствительные поля и возвращает форму на начальный шаг */
  resetPasswordResetForm(): void
  /** Validates and submits the active step / Проверяет валидность и отправляет текущий шаг */
  submitPasswordResetForm(
    event?: SubmitEvent
  ): Promise<ApiData<CmsPasswordResetRequestData | CmsPasswordResetVerifyData | CmsPasswordResetConfirmData> | undefined>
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

  if (candidate === 'email' || candidate === 'sms') {
    return candidate
  }

  return undefined
}

/**
 * Encapsulates reactive multi-step state, validation, focus management, channel switching,
 * and API submission logic for `CmsPasswordResetForm`.
 *
 * Инкапсулирует реактивное многошаговое состояние, валидацию, управление фокусом, переключение каналов
 * и отправку API-запросов для `CmsPasswordResetForm`.
 * @returns Reactive form state, template refs, and step handlers / Реактивное состояние формы, ссылки на элементы и обработчики шагов
 */
export function useCmsPasswordResetForm(): UseCmsPasswordResetFormReturn {
  const {
    passwordResetLoading,
    requestPasswordReset,
    verifyPasswordReset,
    confirmPasswordReset
  } = useCmsPasswordReset()

  /** Template ref to the `CmsComponentOutlet` wrapping the form / Ссылка на `CmsComponentOutlet`, оборачивающий форму */
  const passwordResetFormElement = useTemplateRef<CmsComponentOutletExpose<CmsPasswordResetFormInstance>>('formElement')
  /** Template ref to the request step subcomponent / Ссылка на подкомпонент шага запроса */
  const passwordResetFormRequestStepElement = useTemplateRef<CmsPasswordResetRequestStepExpose>('requestStepElement')
  /** Template ref to the verify step subcomponent / Ссылка на подкомпонент шага проверки */
  const passwordResetFormVerifyStepElement = useTemplateRef<CmsPasswordResetVerifyStepExpose>('verifyStepElement')
  /** Template ref to the confirm step subcomponent / Ссылка на подкомпонент шага подтверждения */
  const passwordResetFormConfirmStepElement = useTemplateRef<CmsPasswordResetConfirmStepExpose>('confirmStepElement')

  /** Current step of the reset flow / Текущий шаг сценария сброса */
  const passwordResetFormStep = ref<CmsPasswordResetFormStep>('request')
  /** Selected delivery channel / Выбранный канал доставки */
  const passwordResetFormChannel = ref<CmsPasswordResetChannel>('email')
  /** Email input value / Значение поля email */
  const passwordResetFormEmail = ref('')
  /** Formatted phone input value / Отформатированное значение поля телефона */
  const passwordResetFormPhone = ref('')
  /** Normalized E.164 phone value / Нормализованное E.164 значение телефона */
  const passwordResetFormPhoneE164 = ref('')
  /** Email reset token value / Значение токена сброса email */
  const passwordResetFormToken = ref('')
  /** SMS verification code value / Значение SMS-кода подтверждения */
  const passwordResetFormCode = ref('')
  /** New password input value / Значение нового пароля */
  const passwordResetFormPassword = ref('')
  /** New password confirmation value / Значение подтверждения нового пароля */
  const passwordResetFormPasswordConfirm = ref('')
  /** Whether an error alert is visible / Отображается ли сообщение об ошибке */
  const passwordResetFormError = ref(false)
  /** Translation key of the active error alert / Ключ перевода активной ошибки */
  const passwordResetFormErrorKey = ref<CmsPasswordResetFormErrorKey>('cms-password_reset-error_request')
  /** Channel and identifier of the latest accepted send / Канал и получатель последней принятой отправки */
  const passwordResetFormSentKey = ref('')
  /** Moment each channel and identifier is locked until / До какого момента заблокирован каждый получатель */
  const resendLocks = ref<Record<string, number>>({})
  /** Current time of the countdown / Текущее время обратного отсчёта */
  const resendClock = ref(0)
  /** Countdown interval, running only while a lock is active / Интервал отсчёта, работает только при активной блокировке */
  let resendTimer: ReturnType<typeof setInterval> | undefined

  /** Whether email delivery channel is active / Активен ли канал доставки email */
  const isPasswordResetFormEmailChannel = computed(() => passwordResetFormChannel.value === 'email')
  /** Whether SMS delivery channel is active / Активен ли канал доставки SMS */
  const isPasswordResetFormSmsChannel = computed(() => passwordResetFormChannel.value === 'sms')
  /** Whether the active step is `'request'` / Активен ли шаг `'request'` */
  const isPasswordResetFormRequestStep = computed(() => passwordResetFormStep.value === 'request')
  /** Whether the active step is `'verify'` / Активен ли шаг `'verify'` */
  const isPasswordResetFormVerifyStep = computed(() => passwordResetFormStep.value === 'verify')
  /** Whether the active step is `'confirm'` / Активен ли шаг `'confirm'` */
  const isPasswordResetFormConfirmStep = computed(() => passwordResetFormStep.value === 'confirm')
  /** Whether the active step is `'success'` / Активен ли шаг `'success'` */
  const isPasswordResetFormSuccessStep = computed(() => passwordResetFormStep.value === 'success')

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
      passwordResetFormErrorKey.value === 'cms-password_reset-error_resend_locked'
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
   * Sets the error banner state and translation key.
   *
   * Устанавливает состояние ошибки и ключ перевода сообщения.
   * @param errorKey Translation key for the error banner / Ключ перевода баннера ошибки
   */
  const setFormError = (errorKey: CmsPasswordResetFormErrorKey): void => {
    passwordResetFormErrorKey.value = errorKey
    passwordResetFormError.value = true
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
      setFormError('cms-password_reset-error_resend_locked')
      return
    }

    setFormError('cms-password_reset-error_request')
  }

  /**
   * Clears transient alert banners.
   *
   * Очищает временные баннеры уведомлений и ошибок.
   */
  const clearAlerts = (): void => {
    passwordResetFormError.value = false
  }

  /**
   * Clears password inputs.
   *
   * Очищает поля пароля.
   */
  const clearPasswords = (): void => {
    passwordResetFormPassword.value = ''
    passwordResetFormPasswordConfirm.value = ''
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
    clearAlerts()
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
   * Updates the email reset token value.
   *
   * Обновляет значение токена сброса email.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormToken = (value: unknown): void => {
    passwordResetFormToken.value = String(value ?? '')
  }

  /**
   * Updates the SMS verification code value.
   *
   * Обновляет значение SMS-кода подтверждения.
   * @param value Raw value from `input-code` update event / Исходное значение события обновления `input-code`
   */
  const updatePasswordResetFormCode = (value: unknown): void => {
    const code = String(value ?? '')

    if (code === passwordResetFormCode.value) {
      return
    }

    passwordResetFormCode.value = code

    if (
      passwordResetFormStep.value === 'verify'
      && code.trim().length >= CMS_PASSWORD_RESET_SMS_CODE_LENGTH
      && resolvePhoneIdentifier()
    ) {
      // Waits for the inputs to sync their validity / Ждёт, пока поля обновят свою валидность
      void nextTick(() => submitPasswordResetForm())
    }
  }

  /**
   * Updates the new password input value.
   *
   * Обновляет значение поля нового пароля.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormPassword = (value: unknown): void => {
    passwordResetFormPassword.value = String(value ?? '')
  }

  /**
   * Updates the confirm password input value.
   *
   * Обновляет значение поля подтверждения нового пароля.
   * @param value Raw value from input update event / Исходное значение события обновления поля
   */
  const updatePasswordResetFormPasswordConfirm = (value: unknown): void => {
    passwordResetFormPasswordConfirm.value = String(value ?? '')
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

    clearAlerts()
    passwordResetFormStep.value = 'verify'
  }

  /**
   * Forcibly switches the form to the given step, bypassing validation and the loading guard.
   *
   * Принудительно переключает форму на указанный шаг без проверки полей и блокировки на время загрузки.
   * @param step Target step / Целевой шаг
   */
  const forcePasswordResetFormStep = (step: CmsPasswordResetFormStep): void => {
    clearAlerts()
    passwordResetFormStep.value = step
  }

  /**
   * Returns to the previous step and clears passwords when leaving the confirmation step.
   *
   * Возвращает форму на предыдущий шаг и очищает пароли при выходе с шага подтверждения.
   */
  const goBackPasswordResetForm = (): void => {
    if (passwordResetLoading.value) {
      return
    }

    clearAlerts()

    if (passwordResetFormStep.value === 'confirm') {
      clearPasswords()
      passwordResetFormStep.value = 'verify'
      return
    }

    if (passwordResetFormStep.value === 'verify') {
      passwordResetFormStep.value = 'request'
    }
  }

  /**
   * Resends password reset instructions for the currently selected channel and identifier.
   *
   * Повторно отправляет инструкции сброса пароля для выбранного канала и идентификатора.
   * @returns API response payload or undefined when skipped / Ответ API или undefined, если отправка пропущена
   */
  const resendPasswordResetForm = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
    if (passwordResetLoading.value) {
      return undefined
    }

    const identifier = resolveRequestIdentifier()

    if (!identifier) {
      passwordResetFormStep.value = 'request'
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
      clearAlerts()
      markRequestSent(response.data?.resendAfterMs)
      return response
    }

    setRequestError(response)
    return response
  }

  /**
   * Clears sensitive fields and resets the form back to the initial request step.
   *
   * Очищает чувствительные поля и возвращает форму на начальный шаг запроса.
   */
  const resetPasswordResetForm = (): void => {
    if (passwordResetLoading.value) {
      return
    }

    clearAlerts()
    clearPasswords()
    passwordResetFormToken.value = ''
    passwordResetFormCode.value = ''
    passwordResetFormSentKey.value = ''
    passwordResetFormStep.value = 'request'
  }

  /**
   * Submits the password reset initiation step.
   *
   * Отправляет шаг инициации сброса пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitRequestStep = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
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
      setFormError('cms-password_reset-error_resend_locked')
      return undefined
    }

    const response = await requestPasswordReset({
      channel: passwordResetFormChannel.value,
      identifier
    })

    if (response && isApiSuccess(response)) {
      clearAlerts()
      markRequestSent(response.data?.resendAfterMs)
      passwordResetFormStep.value = 'verify'
      return response
    }

    setRequestError(response)
    return response
  }

  /**
   * Submits the token or SMS code verification step.
   *
   * Отправляет шаг проверки токена или SMS-кода.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitVerifyStep = async (): Promise<ApiData<CmsPasswordResetVerifyData> | undefined> => {
    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false

    if (isPasswordResetFormEmailChannel.value) {
      const normalizedToken = passwordResetFormToken.value.trim()

      if (!normalizedToken) {
        passwordResetFormVerifyStepElement.value?.focusToken()
        return undefined
      }

      if (!isFormValid) {
        return undefined
      }

      const response = await verifyPasswordReset({
        channel: 'email',
        token: normalizedToken
      })

      if (response && isApiSuccess(response) && response.data?.valid) {
        clearAlerts()
        passwordResetFormStep.value = 'confirm'
        return response
      }

      setFormError('cms-password_reset-error_verify')
      return response
    }

    const phone = resolvePhoneIdentifier()

    if (!phone) {
      passwordResetFormVerifyStepElement.value?.focusPhone()
      return undefined
    }

    const normalizedCode = passwordResetFormCode.value.trim()

    if (!normalizedCode || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
      passwordResetFormVerifyStepElement.value?.focusCode()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    const response = await verifyPasswordReset({
      channel: 'sms',
      phone,
      code: normalizedCode
    })

    if (response && isApiSuccess(response) && response.data?.valid) {
      clearAlerts()
      passwordResetFormStep.value = 'confirm'
      return response
    }

    setFormError('cms-password_reset-error_verify')
    return response
  }

  /**
   * Submits the new password confirmation step.
   *
   * Отправляет шаг подтверждения нового пароля.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitConfirmStep = async (): Promise<ApiData<CmsPasswordResetConfirmData> | undefined> => {
    const isFormValid = passwordResetFormElement.value?.getElement()?.checkValidity?.() !== false

    if (!passwordResetFormPassword.value) {
      passwordResetFormConfirmStepElement.value?.focusPassword()
      return undefined
    }

    if (passwordResetFormPassword.value.length < CMS_PASSWORD_RESET_PASSWORD_MIN_LENGTH) {
      passwordResetFormConfirmStepElement.value?.focusPassword()
      return undefined
    }

    if (!passwordResetFormPasswordConfirm.value) {
      passwordResetFormConfirmStepElement.value?.focusPasswordConfirm()
      return undefined
    }

    if (passwordResetFormPassword.value !== passwordResetFormPasswordConfirm.value) {
      setFormError('cms-password_reset-error_password_mismatch')
      passwordResetFormConfirmStepElement.value?.focusPasswordConfirm()
      return undefined
    }

    if (!isFormValid) {
      return undefined
    }

    let response: ApiData<CmsPasswordResetConfirmData> | undefined

    if (isPasswordResetFormEmailChannel.value) {
      const normalizedToken = passwordResetFormToken.value.trim()

      if (!normalizedToken) {
        passwordResetFormStep.value = 'verify'
        setFormError('cms-password_reset-error_verify')
        return undefined
      }

      response = await confirmPasswordReset({
        channel: 'email',
        token: normalizedToken,
        password: passwordResetFormPassword.value
      })
    } else {
      const phone = resolvePhoneIdentifier()
      const normalizedCode = passwordResetFormCode.value.trim()

      if (!phone || normalizedCode.length < CMS_PASSWORD_RESET_SMS_CODE_LENGTH) {
        passwordResetFormStep.value = 'verify'
        setFormError('cms-password_reset-error_verify')
        return undefined
      }

      response = await confirmPasswordReset({
        channel: 'sms',
        phone,
        code: normalizedCode,
        password: passwordResetFormPassword.value
      })
    }

    if (response && isApiSuccess(response) && response.data?.reset) {
      clearPasswords()
      passwordResetFormToken.value = ''
      passwordResetFormCode.value = ''
      clearAlerts()
      passwordResetFormStep.value = 'success'
      return response
    }

    setFormError('cms-password_reset-error_confirm')
    return response
  }

  /**
   * Validates and submits the currently active step of `CmsPasswordResetForm`.
   *
   * Проверяет валидность и отправляет текущий активный шаг `CmsPasswordResetForm`.
   * @param event Optional native submit event / Необязательное событие отправки формы
   * @returns API response payload or undefined when submission is skipped / Ответ API или undefined, если отправка пропущена
   */
  const submitPasswordResetForm = async (
    event?: SubmitEvent
  ): Promise<ApiData<CmsPasswordResetRequestData | CmsPasswordResetVerifyData | CmsPasswordResetConfirmData> | undefined> => {
    event?.preventDefault()

    if (passwordResetLoading.value) {
      return undefined
    }

    if (passwordResetFormStep.value === 'request') {
      return await submitRequestStep()
    }

    if (passwordResetFormStep.value === 'verify') {
      return await submitVerifyStep()
    }

    if (passwordResetFormStep.value === 'confirm') {
      return await submitConfirmStep()
    }

    return undefined
  }

  return {
    passwordResetFormElement,
    passwordResetFormRequestStepElement,
    passwordResetFormVerifyStepElement,
    passwordResetFormConfirmStepElement,
    passwordResetFormStep,
    passwordResetFormChannel,
    passwordResetFormEmail,
    passwordResetFormPhone,
    passwordResetFormPhoneE164,
    passwordResetFormToken,
    passwordResetFormCode,
    passwordResetFormPassword,
    passwordResetFormPasswordConfirm,
    passwordResetFormError,
    passwordResetFormErrorKey,
    passwordResetFormRequestSent,
    passwordResetFormResendWait,
    isPasswordResetFormPhoneCodeSent,
    passwordResetFormLoading: passwordResetLoading,
    isPasswordResetFormEmailChannel,
    isPasswordResetFormSmsChannel,
    isPasswordResetFormRequestStep,
    isPasswordResetFormVerifyStep,
    isPasswordResetFormConfirmStep,
    isPasswordResetFormSuccessStep,
    updatePasswordResetFormChannel,
    updatePasswordResetFormEmail,
    updatePasswordResetFormPhone,
    updatePasswordResetFormPhoneE164,
    updatePasswordResetFormToken,
    updatePasswordResetFormCode,
    updatePasswordResetFormPassword,
    updatePasswordResetFormPasswordConfirm,
    openPasswordResetFormVerify,
    forcePasswordResetFormStep,
    goBackPasswordResetForm,
    resendPasswordResetForm,
    resetPasswordResetForm,
    submitPasswordResetForm
  }
}
