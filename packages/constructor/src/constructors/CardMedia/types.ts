import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { BadgeComponentInclude } from '../Badge'
import type { CarouselComponentInclude } from '../Carousel'
import type { ImageComponentInclude, ImageEmitsInclude } from '../Image'
import type { CardMediaSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CardMediaComponents = ActionsComponentInclude
  & BadgeComponentInclude
  & CarouselComponentInclude
  & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CardMediaEmits = ActionsEmitsInclude & ImageEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CardMediaExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CardMediaSlots {
  /** Replaces the image or carousel / Заменяет изображение или карусель */
  default?(props: CardMediaSlotData): any
  /** Replaces the badges / Заменяет бейджи */
  badges?(props: CardMediaSlotData): any
  /** Replaces the action buttons / Заменяет кнопки действий */
  actions?(props: CardMediaSlotData): any
  /** Buttons in the bottom corner / Кнопки в нижнем углу */
  bottomActions?(props: CardMediaSlotData): any
  /** Content over the bottom of the media / Содержимое поверх нижней части медиа */
  overlay?(props: CardMediaSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CardMediaClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  body: string
  badges: string
  actions: string
  bottomActions: string
  overlay: string
  bottom: string
  // :classes [!] System label / Системная метка
}
