import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'
import { isArray } from '@dxtmisha/functional-basic'

import { useCmsPasswordResetForm } from './useCmsPasswordResetForm'
import { CmsPasswordResetChannel } from '../types/cmsPasswordResetTypes'

/** Return contract for `useCmsPasswordResetFormChannel` / Возвращаемый контракт `useCmsPasswordResetFormChannel` */
export interface UseCmsPasswordResetFormChannelReturn {
  /** Selected delivery channel / Выбранный канал доставки */
  passwordResetFormChannel: Ref<CmsPasswordResetChannel>
  /** Whether email delivery channel is active / Активен ли канал доставки email */
  isPasswordResetFormEmailChannel: ComputedRef<boolean>
  /** Whether SMS delivery channel is active / Активен ли канал доставки SMS */
  isPasswordResetFormSmsChannel: ComputedRef<boolean>
  /** Updates the selected delivery channel / Обновляет выбранный канал доставки */
  updatePasswordResetFormChannel(value: unknown): void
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

/** Internal provide/inject singleton for password reset channel selection / Внутренний provide/inject-синглтон выбора канала сброса пароля */
const useCmsPasswordResetFormChannelItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormChannelReturn => {
  const {
    passwordResetFormLoading,
    clearPasswordResetFormAlerts
  } = useCmsPasswordResetForm()

  /** Selected delivery channel / Выбранный канал доставки */
  const passwordResetFormChannel = ref<CmsPasswordResetChannel>(CmsPasswordResetChannel.email)

  /** Whether email delivery channel is active / Активен ли канал доставки email */
  const isPasswordResetFormEmailChannel = computed(() => passwordResetFormChannel.value === CmsPasswordResetChannel.email)
  /** Whether SMS delivery channel is active / Активен ли канал доставки SMS */
  const isPasswordResetFormSmsChannel = computed(() => passwordResetFormChannel.value === CmsPasswordResetChannel.sms)

  /**
   * Updates the selected delivery channel while preserving entered contact details.
   *
   * Обновляет выбранный канал доставки, сохраняя введённые контактные данные.
   * @param value Raw selection value from `segment-control` / Исходное значение выбора из `segment-control`
   */
  const updatePasswordResetFormChannel = (value: unknown): void => {
    if (passwordResetFormLoading.value) {
      return
    }

    const nextChannel = resolveChannel(value)

    if (!nextChannel || nextChannel === passwordResetFormChannel.value) {
      return
    }

    passwordResetFormChannel.value = nextChannel
    clearPasswordResetFormAlerts()
  }

  return {
    passwordResetFormChannel,
    isPasswordResetFormEmailChannel,
    isPasswordResetFormSmsChannel,
    updatePasswordResetFormChannel
  }
})

/**
 * Manages the active delivery channel (`email` or `sms`) for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет активным каналом доставки (`email` или `sms`) для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Channel state and updater / Состояние канала и обработчик переключения
 */
export const useCmsPasswordResetFormChannel = (): ReturnType<typeof useCmsPasswordResetFormChannelItem> => useCmsPasswordResetFormChannelItem()
