import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ImageComponentInclude } from '../Image'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type QuoteComponents = ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type QuoteEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface QuoteExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface QuoteSlots {
  /** Replaces the text of the quote / Заменяет текст цитаты */
  default?(props: Record<string, never>): any
  /** Replaces the author and role / Заменяет автора и роль */
  author?(props: Record<string, never>): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type QuoteClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  text: string
  footer: string
  image: string
  author: string
  role: string
  // :classes [!] System label / Системная метка
}
