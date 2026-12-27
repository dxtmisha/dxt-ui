import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { SnippetSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type SnippetComponents = ButtonComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type SnippetEmits = {
  /** Event triggered after the value is copied to the clipboard / Событие после копирования значения в буфер обмена */
  copy: [value: string]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface SnippetExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Copies the value to the clipboard / Копирует значение в буфер обмена */
  copy(): Promise<void>
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface SnippetSlots {
  /** Custom presentation of the value, for example highlighted code / Своё представление значения, например подсвеченный код */
  default?(props: SnippetSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type SnippetClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  content: string
  button: string
  status: string
  // :classes [!] System label / Системная метка
}
