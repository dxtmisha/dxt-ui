import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { TableOfContentsItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TableOfContentsComponents = object

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TableOfContentsEmits = {
  /** The current heading changed / Изменился текущий заголовок */
  'update:selected': [id: string]
  /** An item of the list is clicked / Нажат пункт списка */
  click: [event: MouseEvent, item: TableOfContentsItem]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface TableOfContentsExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface TableOfContentsSlots {
  /** Replaces the title / Заменяет заголовок */
  label?(props: Record<string, never>): any
  /** Replaces the text of an item / Заменяет текст пункта */
  item?(props: TableOfContentsItem): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TableOfContentsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  title: string
  list: string
  item: string
  link: string
  // :classes [!] System label / Системная метка
}
