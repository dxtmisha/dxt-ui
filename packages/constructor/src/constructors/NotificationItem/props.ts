import type { ConstrBind } from '@dxtmisha/functional'

import type { AvatarPropsBasic } from '../Avatar'
import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconPropsBasic, IconPropsInclude, IconValue } from '../Icon'
import type { EventClickProps } from '../../types/eventClickTypes'
import type {
  TextClosePropsInclude,
  TextUnreadPropsInclude
} from '../../types/textTypes'

import type { NotificationItemId } from './basicTypes'

/** NotificationItem design token properties / Свойства дизайн-токенов NotificationItem */
type NotificationItemPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  unread?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the NotificationItem component / Базовые свойства компонента NotificationItem */
export type NotificationItemPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Avatar extends AvatarPropsBasic = AvatarPropsBasic
> = EventClickProps
  & ButtonPropsInclude<Button>
  & IconPropsInclude<Icon>
  & TextClosePropsInclude
  & TextUnreadPropsInclude
  & {
    /** Notification identifier / Идентификатор уведомления */
    id?: NotificationItemId
    /** Headline / Заголовок */
    headline?: string
    /** Text of the notification / Текст уведомления */
    description?: string
    /** Formatted time / Форматированное время */
    time?: string
    /** Full date and time for the 'title' attribute / Полная дата и время для атрибута 'title' */
    timeTitle?: string
    /** Avatar image URL or Avatar properties, used instead of the icon / URL аватара или свойства Avatar вместо иконки */
    avatar?: string | ConstrBind<Avatar>
    /** Additional attributes for Avatar / Дополнительные атрибуты Avatar */
    avatarAttrs?: ConstrBind<Avatar>
    /** Shows the dismiss button / Показывает кнопку скрытия */
    removable?: boolean
    /** Hides the notification by itself when the dismiss button is pressed / Скрывает уведомление само по нажатию кнопки скрытия */
    autoHide?: boolean
    /** Icon of the dismiss button / Иконка кнопки скрытия */
    iconRemove?: IconValue<Icon>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type NotificationItemProps = NotificationItemPropsBasic & NotificationItemPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsNotificationItem = {
  iconRemove: 'close',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
