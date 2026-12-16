import type { VNode } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ScrollStickyBindItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ScrollStickyComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ScrollStickyEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ScrollStickyExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ScrollStickySlots {
  /** Slot for default ScrollSticky content / Слот для основного содержимого ScrollSticky */
  default?(props: {
    /**
     * Recalculates the scroll width. /
     * Пересчитывает ширину прокрутки.
     */
    onResize(): void
  }): VNode[]

  /**
   * Slot for context element replacement / Слот для замены элемента контекста
   */
  context?(props: ScrollStickyBindItem): VNode[]

  /**
   * Slot for scroll element replacement / Слот для замены элемента прокрутки
   */
  scroll?(props: ScrollStickyBindItem): VNode[]
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ScrollStickyClasses = {
  /** Main class name / Название основного класса */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  context: string
  scroll: string
  // :classes [!] System label / Системная метка
}
