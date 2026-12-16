import type { VNode } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { EventClickExpose } from '../../types/eventClickTypes'
import type {
  CarouselPaginationItemEmitsInclude,
  CarouselPaginationItemSlotDefault
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CarouselPaginationItemComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CarouselPaginationItemEmits = CarouselPaginationItemEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CarouselPaginationItemExpose extends EventClickExpose, ConstrExpose<HTMLButtonElement, object> {
  /** Checks whether the item is currently selected / Проверяет, выбран ли текущий элемент */
  isSelected(): boolean
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CarouselPaginationItemSlots {
  /** Default slot for custom pagination item content / Слот по умолчанию для пользовательского содержимого элемента пагинации */
  default?(props: CarouselPaginationItemSlotDefault): VNode[]
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CarouselPaginationItemClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
