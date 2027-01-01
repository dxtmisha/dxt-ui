import { type NotificationListPropsBasic, defaultsNotificationList } from '@dxtmisha/constructor/NotificationList'

import type { ButtonProps } from '../Button'
import type { NotificationItemProps } from '../NotificationItem'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type NotificationListProps = NotificationListPropsBasic<
  ButtonProps,
  NotificationItemProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsNotificationList,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
