import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { NotificationItemPropsInclude } from './basicTypes'
import type { NotificationItemProps } from './props'
import type { NotificationItemExpose, NotificationItemSlots } from './types'

/**
 * Embeds NotificationItem rows inside a parent list.
 *
 * Подключает уведомления внутри родительского списка.
 */
export class NotificationItemInclude extends ComponentIncludeAbstract<
  NotificationItemPropsInclude,
  NotificationItemProps,
  NotificationItemExpose,
  NotificationItemSlots
> {
  /** Notifications do not share one element ref / Уведомления не делят одну ссылку на элемент */
  protected override readonly hasInitElement = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'notificationItem'
  /** Property name with shared row attributes / Имя свойства с общими атрибутами строк */
  protected override readonly propsAttrsName = 'itemAttrs'
}
