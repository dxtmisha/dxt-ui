import { ref, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'
import { isArray } from '@dxtmisha/functional-basic'

import { CmsPasswordResetChannel } from '../../types/cmsPasswordResetTypes'

/** Return contract for `useCmsPasswordResetFormChannel` / Возвращаемый контракт `useCmsPasswordResetFormChannel` */
export interface UseCmsPasswordResetFormChannelReturn {
  /** Selected delivery channel / Выбранный канал доставки */
  passwordResetFormChannel: Ref<CmsPasswordResetChannel>
  /** Updates the selected delivery channel / Обновляет выбранный канал доставки */
  updatePasswordResetFormChannel(value: unknown): void
}

/** Supported channel values derived from enum / Поддерживаемые значения каналов из enum */
const CHANNEL_LIST = /* #__PURE__ */ Object.values(CmsPasswordResetChannel)

/**
 * Checks whether the provided value is a supported password reset channel.
 *
 * Проверяет, является ли переданное значение поддерживаемым каналом сброса пароля.
 * @param value Raw selection value / Исходное выбранное значение
 * @returns Narrowed channel value or undefined / Суженное значение канала или undefined
 */
function resolveChannel(value: unknown): CmsPasswordResetChannel | undefined {
  const candidate = isArray(value) ? value[0] : value

  if (CHANNEL_LIST.includes(candidate as CmsPasswordResetChannel)) {
    return candidate as CmsPasswordResetChannel
  }

  return undefined
}

/** Internal provide/inject singleton for password reset channel selection / Внутренний provide/inject-синглтон выбора канала сброса пароля */
const useCmsPasswordResetFormChannelItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormChannelReturn => {
  /** Selected delivery channel / Выбранный канал доставки */
  const channel = ref<CmsPasswordResetChannel>(CmsPasswordResetChannel.email)

  /**
   * Updates the selected delivery channel while preserving entered contact details.
   *
   * Обновляет выбранный канал доставки, сохраняя введённые контактные данные.
   * @param value Raw selection value from `segment-control` / Исходное значение выбора из `segment-control`
   */
  const updateChannel = (value: unknown): void => {
    const nextChannel = resolveChannel(value)

    if (nextChannel && nextChannel !== channel.value) {
      channel.value = nextChannel
    }
  }

  return {
    passwordResetFormChannel: channel,
    updatePasswordResetFormChannel: updateChannel
  }
})

/**
 * Manages the active delivery channel (`email` or `sms`) for `CmsPasswordResetForm` via `executeUseProvide`.
 *
 * Управляет активным каналом доставки (`email` или `sms`) для `CmsPasswordResetForm` через `executeUseProvide`.
 * @returns Channel state and updater / Состояние канала и обработчик переключения
 */
export const useCmsPasswordResetFormChannel = (): ReturnType<typeof useCmsPasswordResetFormChannelItem> => useCmsPasswordResetFormChannelItem()
