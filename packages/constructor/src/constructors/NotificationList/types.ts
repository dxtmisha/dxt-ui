import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { NotificationItemComponentInclude, NotificationItemId } from '../NotificationItem'

import type { NotificationListData, NotificationListSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type NotificationListComponents = ButtonComponentInclude & NotificationItemComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type NotificationListEmits = {
  /** A notification was chosen / Выбрано уведомление */
  select: [id: NotificationItemId, item: NotificationListData]
  /** The dismiss button of a notification was pressed / Нажата кнопка скрытия уведомления */
  remove: [id: NotificationItemId, item: NotificationListData]
  /** All notifications have to be marked as read / Нужно отметить все уведомления прочитанными */
  readAll: []
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface NotificationListExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface NotificationListSlots {
  /** Content after the list, for example a link to all notifications / Содержимое после списка, например ссылка на все уведомления */
  default?(): any
  /** Empty state content / Содержимое пустого состояния */
  empty?(): any
  /** Custom icon of a notification / Пользовательская иконка уведомления */
  icon?(props: NotificationListSlotData): any
  /** Replaces the description of a notification / Заменяет текст уведомления */
  description?(props: NotificationListSlotData): any
  /** Buttons of a notification / Кнопки уведомления */
  actions?(props: NotificationListSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type NotificationListClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  title: string
  readAll: string
  list: string
  item: string
  empty: string
  // :classes [!] System label / Системная метка
}
