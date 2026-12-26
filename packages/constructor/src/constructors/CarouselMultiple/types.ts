import type { ConstrClass } from '@dxtmisha/functional'

import type {
  CarouselComponents,
  CarouselEmits,
  CarouselExpose,
  CarouselSlots
} from '../Carousel'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CarouselMultipleComponents = CarouselComponents

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CarouselMultipleEmits = CarouselEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export type CarouselMultipleExpose = CarouselExpose

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type CarouselMultipleSlots = CarouselSlots

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CarouselMultipleClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  viewport: string
  track: string
  item: string
  controls: string
  previous: string
  next: string
  autoplay: string
  pagination: string
  // :classes [!] System label / Системная метка
}
