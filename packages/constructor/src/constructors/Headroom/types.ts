import type { VNode } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'
import type { HeadroomEmitsInclude, HeadroomExposeInclude } from '../../types/headroomTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type HeadroomComponents = {
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type HeadroomEmits = HeadroomEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export type HeadroomExpose = ConstrExpose<HTMLDivElement, HeadroomExposeInclude>

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface HeadroomSlots {
  /** Default slot for headroom content / Основной слот для содержимого headroom */
  default?(props?: Record<string, unknown>): VNode[]
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type HeadroomClasses = {
  /** Main headroom class / Основной класс headroom */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
