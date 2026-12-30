import type { ComputedRef } from 'vue'
import { executeUseProvide, isApiSuccess, useTimerRef, type ApiData } from '@dxtmisha/functional'

import { useCmsPasswordReset } from '../useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from './useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormErrors } from './useCmsPasswordResetFormErrors'
import { useCmsPasswordResetFormInputEmail } from './useCmsPasswordResetFormInputEmail'
import { useCmsPasswordResetFormInputPhone } from './useCmsPasswordResetFormInputPhone'
import { useCmsPasswordResetFormStep } from './useCmsPasswordResetFormStep'
import { useCmsPasswordResetFormValues } from './useCmsPasswordResetFormValues'

import {
  CmsPasswordResetFormErrorKey,
  CmsPasswordResetFormStep
} from '../../types/user/cmsPasswordResetFormTypes'
import {
  CmsPasswordResetChannel,
  type CmsPasswordResetRequestData
} from '../../types/user/cmsPasswordResetTypes'

/** Resend delay used when the server does not report one / Пауза повторной отправки, если сервер её не сообщил */
export const CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS = 30 * 1000

/** Return contract for `useCmsPasswordResetFormStepRequest` / Возвращаемый контракт `useCmsPasswordResetFormStepRequest` */
export interface UseCmsPasswordResetFormStepRequestReturn {
  /** Time left before another send is allowed, `MM:SS` or empty / Остаток до повторной отправки, `MM:SS` или пусто */
  passwordResetFormStepRequestResendWait: ComputedRef<string>
  /** Resends reset instructions for the current channel and identifier / Повторно отправляет инструкции сброса */
  resendPasswordResetFormStepRequest(): Promise<ApiData<CmsPasswordResetRequestData> | undefined>
  /** Validates and submits the request step / Проверяет и отправляет шаг запроса */
  submitPasswordResetFormStepRequest(): Promise<ApiData<CmsPasswordResetRequestData> | undefined>
}

/** Internal provide/inject singleton for the `request` step / Внутренний provide/inject-синглтон шага `request` */
const useCmsPasswordResetFormStepRequestItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormStepRequestReturn => {
  const { passwordResetLoading } = useCmsPasswordReset()
  const { setPasswordResetFormStep } = useCmsPasswordResetFormStep()
  const { passwordResetFormChannel } = useCmsPasswordResetFormChannel()
  const {
    passwordResetFormEmail,
    resolvePasswordResetFormPhoneIdentifier
  } = useCmsPasswordResetFormValues()
  const {
    passwordResetFormError,
    setPasswordResetFormError,
    clearPasswordResetFormError
  } = useCmsPasswordResetFormErrors()
  const { submitPasswordResetFormInputEmail } = useCmsPasswordResetFormInputEmail()
  const { submitPasswordResetFormInputPhone } = useCmsPasswordResetFormInputPhone()

  /** Resend cooldown timer / Таймер блокировки повторной отправки */
  const timer = useTimerRef({
    onFinish: () => {
      if (passwordResetFormError.value === CmsPasswordResetFormErrorKey.resendLocked) {
        clearPasswordResetFormError()
      }
    }
  })

  /**
   * Handles the API response: updates error state and starts the cooldown timer.
   *
   * Обрабатывает ответ API: обновляет статус ошибки и запускает таймер блокировки.
   * @param response API response payload / Ответ API
   * @returns Whether the request succeeded / Успешен ли запрос
   */
  const handleResponse = (
    response: ApiData<CmsPasswordResetRequestData> | undefined
  ): boolean => {
    if (
      response
      && isApiSuccess(response)
    ) {
      clearPasswordResetFormError()
      timer.start(response.resendAfterMs ?? CMS_PASSWORD_RESET_RESEND_COOLDOWN_MS)
      return true
    }

    const delay = Number(response?.retryAfterMs)

    if (delay > 0) {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.resendLocked)
      timer.start(delay)
    } else {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.request)
    }

    return false
  }

  /**
   * Checks whether the identifier of the currently selected channel is filled.
   *
   * Проверяет, заполнен ли идентификатор выбранного канала.
   * @returns Whether the identifier is filled / Заполнен ли идентификатор
   */
  const hasIdentifier = (): boolean => {
    switch (passwordResetFormChannel.value) {
      case CmsPasswordResetChannel.email:
        return Boolean(passwordResetFormEmail.value.trim())
      case CmsPasswordResetChannel.sms:
        return Boolean(resolvePasswordResetFormPhoneIdentifier())
    }
  }

  /**
   * Submits the identifier of the currently selected channel.
   *
   * Отправляет идентификатор выбранного канала.
   * @returns API response payload or undefined when validation fails / Ответ API или undefined при ошибке валидации
   */
  const submitChannel = (): Promise<ApiData<CmsPasswordResetRequestData> | false | undefined> => {
    switch (passwordResetFormChannel.value) {
      case CmsPasswordResetChannel.email:
        return submitPasswordResetFormInputEmail()
      case CmsPasswordResetChannel.sms:
        return submitPasswordResetFormInputPhone()
    }
  }

  /**
   * Resends password reset instructions for the currently selected channel and identifier.
   *
   * Повторно отправляет инструкции сброса пароля для выбранного канала и идентификатора.
   * @returns API response payload or undefined when skipped / Ответ API или undefined, если отправка пропущена
   */
  const resend = async (): Promise<ApiData<CmsPasswordResetRequestData> | undefined> => {
    if (
      passwordResetLoading.value
      || timer.isActive.value
    ) {
      return undefined
    }

    if (!hasIdentifier()) {
      setPasswordResetFormStep(CmsPasswordResetFormStep.request)
      return undefined
    }

    const response = await submitChannel()

    if (response === false) {
      return undefined
    }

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
    if (passwordResetLoading.value) {
      return undefined
    }

    if (timer.isActive.value) {
      setPasswordResetFormError(CmsPasswordResetFormErrorKey.resendLocked)
      return undefined
    }

    const response = await submitChannel()

    if (response === false) {
      return undefined
    }

    if (handleResponse(response)) {
      setPasswordResetFormStep(CmsPasswordResetFormStep.verifySent)
    }

    return response
  }

  return {
    passwordResetFormStepRequestResendWait: timer.format,
    resendPasswordResetFormStepRequest: resend,
    submitPasswordResetFormStepRequest: submitStep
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
export const useCmsPasswordResetFormStepRequest = (): ReturnType<typeof useCmsPasswordResetFormStepRequestItem> => useCmsPasswordResetFormStepRequestItem()
