import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { AvatarComponentInclude } from '../Avatar'
import type { ButtonComponentInclude } from '../Button'
import type { IconComponentInclude } from '../Icon'
import type { EventClickEmits } from '../../types/eventClickTypes'

import type { NotificationItemId, NotificationItemSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type NotificationItemComponents = AvatarComponentInclude
  & ButtonComponentInclude
  & IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type NotificationItemEmits = EventClickEmits & {
  /** The dismiss button was pressed / Нажата кнопка скрытия */
  remove: [id?: NotificationItemId]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface NotificationItemExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface NotificationItemSlots {
  /** Replaces the description / Заменяет текст уведомления */
  default?(props: NotificationItemSlotData): any
  /** Custom icon or picture / Пользовательская иконка или картинка */
  icon?(props: NotificationItemSlotData): any
  /** Buttons of the notification, outside the clickable area / Кнопки уведомления вне кликабельной области */
  actions?(props: NotificationItemSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type NotificationItemClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  area: string
  icon: string
  content: string
  title: string
  description: string
  time: string
  status: string
  actions: string
  remove: string
  // :classes [!] System label / Системная метка
  /** Wrapper of the area and the buttons / Обёртка области и кнопок */
  body: string
}
