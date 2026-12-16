import type { VNode } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type AreaComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type AreaEmits = {}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface AreaExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export type AreaSlots = Record<string, (props?: Record<string, unknown>) => VNode[]>

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type AreaClasses = {
  /** Main class / Главный класс */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
