import type { VNode } from 'vue'
import type { ConstrClass, ListSelectedList, ConstrExpose } from '@dxtmisha/functional'
import type { EventClickEmits, EventClickExpose } from '../../types/eventClickTypes'

import type { ModelEmitsSelected } from '../../types/modelTypes'

import type { CollageItemComponentInclude } from '../CollageItem'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CollageComponents = CollageItemComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CollageEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CollageExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {
  /** Recalculates and updates the layout / Пересчитывает и обновляет макет */
  update(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CollageSlots {
  /** Default slot for custom content / Слот по умолчанию для пользовательского содержимого */
  default?(props?: Record<string, unknown>): VNode[]
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CollageClasses = {
  /** Main root element class / Класс главного корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  body: string
  item: string
  // :classes [!] System label / Системная метка
}
