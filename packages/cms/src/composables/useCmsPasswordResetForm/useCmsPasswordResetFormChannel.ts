import { ref, type Ref } from 'vue'
import { executeUseProvide } from '@dxtmisha/functional'
import { GlobalServer, isArray } from '@dxtmisha/functional-basic'

import { CMS_GLOBAL_DEFAULTS } from '../../functions/initCms/initCmsGlobal'
import { useCmsPasswordReset } from '../useCmsPasswordReset'

import { CmsGlobalKey } from '../../types/cmsInitTypes'
import { CmsPasswordResetChannel } from '../../types/cmsPasswordResetTypes'

/** Return contract for `useCmsPasswordResetFormChannel` / Возвращаемый контракт `useCmsPasswordResetFormChannel` */
export interface UseCmsPasswordResetFormChannelReturn {
  /** Selected delivery channel / Выбранный канал доставки */
  passwordResetFormChannel: Ref<CmsPasswordResetChannel>
  /** Available delivery channels based on global settings / Доступные каналы доставки согласно глобальным настройкам */
  passwordResetFormChannelList: readonly CmsPasswordResetChannel[]
  /** Whether at least one delivery channel is enabled / Доступен ли хотя бы один канал доставки */
  isPasswordResetFormChannelAvailable: boolean
  /** Whether multiple delivery channels are enabled / Доступно ли несколько каналов доставки */
  isPasswordResetFormChannelMultiple: boolean
  /** Updates the selected delivery channel when it is enabled / Обновляет выбранный канал доставки, если он доступен */
  updatePasswordResetFormChannel(value: unknown): void
}

/**
 * Resolves the list of enabled password reset channels from `GlobalServer` with fallback to `CMS_GLOBAL_DEFAULTS`.
 *
 * Возвращает список доступных каналов сброса пароля из `GlobalServer` с откатом к `CMS_GLOBAL_DEFAULTS`.
 * @returns Enabled delivery channels / Список доступных каналов доставки
 */
function resolveAvailableChannels(): CmsPasswordResetChannel[] {
  const isPasswordResetEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordReset)
    ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordReset]

  if (!isPasswordResetEnabled) {
    return []
  }

  const isEmailEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordResetEmail)
    ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordResetEmail]
  const isSmsEnabled = GlobalServer.get<boolean>(CmsGlobalKey.passwordResetSms)
    ?? CMS_GLOBAL_DEFAULTS[CmsGlobalKey.passwordResetSms]

  const channels: CmsPasswordResetChannel[] = []

  if (isEmailEnabled) {
    channels.push(CmsPasswordResetChannel.email)
  }

  if (isSmsEnabled) {
    channels.push(CmsPasswordResetChannel.sms)
  }

  return channels
}

/**
 * Checks whether the provided value is among the enabled password reset channels.
 *
 * Проверяет, входит ли переданное значение в список доступных каналов сброса пароля.
 * @param value Raw selection value / Исходное выбранное значение
 * @param availableChannels Enabled delivery channels / Доступные каналы доставки
 * @returns Narrowed channel value or undefined / Суженное значение канала или undefined
 */
function resolveChannel(
  value: unknown,
  availableChannels: readonly CmsPasswordResetChannel[]
): CmsPasswordResetChannel | undefined {
  const candidate = isArray(value) ? value[0] : value

  if (availableChannels.includes(candidate as CmsPasswordResetChannel)) {
    return candidate as CmsPasswordResetChannel
  }

  return undefined
}

/** Internal provide/inject singleton for password reset channel selection / Внутренний provide/inject-синглтон выбора канала сброса пароля */
const useCmsPasswordResetFormChannelItem = /* #__PURE__ */ executeUseProvide((): UseCmsPasswordResetFormChannelReturn => {
  const { passwordResetLoading } = useCmsPasswordReset()
  const availableChannels = resolveAvailableChannels()

  /** Selected delivery channel / Выбранный канал доставки */
  const channel = ref<CmsPasswordResetChannel>(availableChannels[0] ?? CmsPasswordResetChannel.email)

  /**
   * Updates the selected delivery channel while preserving entered contact details.
   *
   * Обновляет выбранный канал доставки, сохраняя введённые контактные данные.
   * @param value Raw selection value from `segment-control` / Исходное значение выбора из `segment-control`
   */
  const updateChannel = (value: unknown): void => {
    if (passwordResetLoading.value) {
      return
    }

    const nextChannel = resolveChannel(value, availableChannels)

    if (nextChannel && nextChannel !== channel.value) {
      channel.value = nextChannel
    }
  }

  return {
    passwordResetFormChannel: channel,
    passwordResetFormChannelList: availableChannels,
    isPasswordResetFormChannelAvailable: availableChannels.length > 0,
    isPasswordResetFormChannelMultiple: availableChannels.length > 1,
    updatePasswordResetFormChannel: updateChannel
  }
})

/**
 * Manages the active delivery channel (`email` or `sms`) for `CmsPasswordResetForm` via `executeUseProvide`,
 * respecting global channel availability settings from `GlobalServer`.
 *
 * Управляет активным каналом доставки (`email` или `sms`) для `CmsPasswordResetForm` через `executeUseProvide`
 * с учётом глобальных настроек доступности каналов из `GlobalServer`.
 * @returns Channel state, availability flags, and updater / Состояние канала, флаги доступности и обработчик переключения
 */
export const useCmsPasswordResetFormChannel = (): ReturnType<typeof useCmsPasswordResetFormChannelItem> => useCmsPasswordResetFormChannelItem()
