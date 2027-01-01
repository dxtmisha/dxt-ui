import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { FormattedDateComponentInclude } from '../FormattedDate'
import type { ImageComponentInclude } from '../Image'
import type { ArticleMetaSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ArticleMetaComponents = FormattedDateComponentInclude
  & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ArticleMetaEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ArticleMetaExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ArticleMetaSlots {
  /** Replaces the author / Заменяет автора */
  author?(props: ArticleMetaSlotData): any
  /** Additional content at the end / Дополнительное содержимое в конце */
  default?(props: ArticleMetaSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ArticleMetaClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  image: string
  author: string
  date: string
  readingTime: string
  views: string
  // :classes [!] System label / Системная метка
}
