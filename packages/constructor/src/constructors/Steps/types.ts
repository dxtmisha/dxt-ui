import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'

import type { ModelEmits } from '../../types/modelTypes'
import type { StepsEventData, StepsSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type StepsComponents = IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type StepsEmits = ModelEmits<number> & {
  /** Emitted when the active step index changes / Испускается при смене активного шага */
  change: [index: number, data: StepsEventData]
  /** Emitted when a clickable step is activated / Испускается при нажатии на доступный шаг */
  click: [index: number, data: StepsEventData]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface StepsExpose extends ConstrExpose<HTMLElement, object> {
  /** Returns the current zero-based step index / Возвращает текущий индекс шага */
  getCurrent: () => number
  /** Sets the active step index clamped to valid bounds / Устанавливает индекс активного шага */
  setCurrent: (index: number) => number
  /** Moves to the next step / Переходит к следующему шагу */
  next: () => number
  /** Moves to the previous step / Переходит к предыдущему шагу */
  previous: () => number
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface StepsSlots {
  /** Additional content appended to the root / Дополнительное содержимое в корне */
  default?(): any
  /** Custom full step item slot / Пользовательский слот шага целиком */
  item?(props: StepsSlotData): any
  /** Custom indicator slot / Пользовательский слот индикатора */
  indicator?(props: StepsSlotData): any
  /** Custom label slot / Пользовательский слот заголовка */
  label?(props: StepsSlotData): any
  /** Custom description slot / Пользовательский слот описания */
  description?(props: StepsSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type StepsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  list: string
  item: string
  button: string
  indicator: string
  number: string
  icon: string
  content: string
  label: string
  caption: string
  description: string
  connector: string
  // :classes [!] System label / Системная метка
}
