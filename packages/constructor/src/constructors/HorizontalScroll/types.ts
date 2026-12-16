import type { VNode } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'
import type { HorizontalScrollControlItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type HorizontalScrollComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type HorizontalScrollEmits = {
  // load: [value: string]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface HorizontalScrollExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the main HTML element / Возвращает главный HTML-элемент */
  getElement(): HTMLDivElement | undefined
  /** Scrolls the area to the currently selected element / Прокручивает область до текущего выбранного элемента */
  toSelected(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface HorizontalScrollSlots {
  /** Slot for default horizontal scroll content / Слот для основного содержимого горизонтальной прокрутки */
  default?(props: HorizontalScrollControlItem): VNode[]
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type HorizontalScrollClasses = {
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
