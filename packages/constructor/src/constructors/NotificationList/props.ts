import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { NotificationItemPropsBasic, NotificationItemPropsInclude } from '../NotificationItem'
import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type {
  TextMarkAllReadPropsInclude,
  TextNotificationEmptyPropsInclude,
  TextNotificationsPropsInclude
} from '../../types/textTypes'

import type { NotificationListData } from './basicTypes'

/** NotificationList design token properties / Свойства дизайн-токенов NotificationList */
type NotificationListPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Basic properties of the NotificationList component / Базовые свойства компонента NotificationList */
export type NotificationListPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  NotificationItem extends NotificationItemPropsBasic = NotificationItemPropsBasic
> = AriaLabelPropsInclude
  & ButtonPropsInclude<Button>
  & NotificationItemPropsInclude<NotificationItem>
  & TextMarkAllReadPropsInclude
  & TextNotificationEmptyPropsInclude
  & TextNotificationsPropsInclude
  & {
    /** Notifications / Уведомления */
    list?: readonly NotificationListData[]
    /** Hides the header with the headline and the read-all button / Скрывает шапку с заголовком и кнопкой прочтения */
    headerHide?: boolean
    /** Hides the read-all button / Скрывает кнопку «прочитать всё» */
    readAllHide?: boolean
    /** Hides a notification by itself when its dismiss button is pressed / Скрывает уведомление само по нажатию его кнопки скрытия */
    autoHide?: boolean
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type NotificationListProps = NotificationListPropsBasic & NotificationListPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsNotificationList = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
