import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'
import type { InputCodeItemPropsBasic } from './props'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type InputCodeItemComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type InputCodeItemEmits = {
  /** Event triggered on focus / Событие, вызываемое при фокусе */
  focus: [index: InputCodeItemPropsBasic['index']]
  /** Event triggered on input / Событие, вызываемое при вводе */
  input: [index: InputCodeItemPropsBasic['index'], value: string]
  /** Event triggered on paste / Событие, вызываемое при вставке */
  paste: [index: InputCodeItemPropsBasic['index'], value: string]
  /** Event triggered on backspace / Событие, вызываемое при нажатии Backspace */
  backspace: [index: InputCodeItemPropsBasic['index']]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface InputCodeItemExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Item index / Индекс элемента */
  index: InputCodeItemPropsBasic['index']
  /** Current cell value / Текущее значение ячейки */
  getValue(): string
  /** Set the item's value / Установить значение элемента */
  set(value: string): void
  /** Set tabindex / Установить tabindex */
  setTabindex(value: number | string | undefined): void
  /** Reset the item's value / Сбросить значение элемента */
  reset(): void
  /** Focus the input element / Сфокусировать элемент ввода */
  focusInput(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface InputCodeItemSlots { }

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type InputCodeItemClasses = {
  /** Main class / Главный класс */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  sub: string
  // :classes [!] System label / Системная метка
}
