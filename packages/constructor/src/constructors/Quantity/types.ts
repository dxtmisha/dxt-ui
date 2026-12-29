import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { FormattedNumberComponentInclude } from '../FormattedNumber'
import type { MaskComponentInclude } from '../Mask'

import type { ModelEmits } from '../../types/modelTypes'
import type { QuantityEventData, QuantitySlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type QuantityComponents = ButtonComponentInclude
  & FormattedNumberComponentInclude
  & MaskComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type QuantityEmits
  = ModelEmits<number>
    & {
      /** Emitted on any committed quantity change / Испускается при любом изменении количества */
      change: [value: number, data: QuantityEventData]
      /** Emitted when the quantity transitions from zero to positive / Испускается при переходе количества из нуля в положительное */
      add: [value: number, data: QuantityEventData]
      /** Emitted when the quantity is incremented / Испускается при увеличении количества */
      increment: [value: number, data: QuantityEventData]
      /** Emitted when the quantity is decremented / Испускается при уменьшении количества */
      decrement: [value: number, data: QuantityEventData]
      /** Emitted when the quantity drops to zero / Испускается при сбросе количества в ноль */
      remove: [value: number, data: QuantityEventData]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface QuantityExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current numeric value / Возвращает текущее числовое значение */
  getValue: () => number
  /** Sets the quantity to a clamped value / Устанавливает количество с учётом ограничений */
  setValue: (value: number) => number
  /** Adds the initial quantity when currently zero / Добавляет начальное количество при нулевом значении */
  add: () => number
  /** Increments the quantity by one step / Увеличивает количество на один шаг */
  increment: () => number
  /** Decrements the quantity or removes it at the threshold / Уменьшает количество или удаляет на границе */
  decrement: () => number
  /** Resets the quantity to zero when removable / Сбрасывает количество в ноль при разрешённом удалении */
  remove: () => number
  /** Moves focus to the primary interactive control / Переводит фокус на основной интерактивный элемент */
  focus: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface QuantitySlots {
  /** Additional content appended to the root / Дополнительное содержимое в корневом элементе */
  default?(props: QuantitySlotData): any
  /** Replaces the collapsed add-to-cart button / Заменяет свёрнутую кнопку добавления в корзину */
  add?(props: QuantitySlotData): any
  /** Replaces the decrement/delete button / Заменяет кнопку уменьшения/удаления */
  decrement?(props: QuantitySlotData): any
  /** Replaces the prefix element / Заменяет префикс */
  prefix?(props: QuantitySlotData): any
  /** Replaces the non-editable value display / Заменяет отображение значения в нередактируемом режиме */
  value?(props: QuantitySlotData): any
  /** Replaces the suffix element / Заменяет суффикс */
  suffix?(props: QuantitySlotData): any
  /** Replaces the increment button / Заменяет кнопку увеличения */
  increment?(props: QuantitySlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type QuantityClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  add: string
  decrement: string
  value: string
  prefix: string
  input: string
  mask: string
  suffix: string
  increment: string
  // :classes [!] System label / Системная метка
}
