import type { VNode } from 'vue'
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'
import type { SkeletonClassesList } from './basicTypes'

/** Interface for describing which components need to be connected for work / Интерфейс для описания, какие компоненты надо подключить для работы */
export type SkeletonComponents = {}

/** Type describing available events / Тип, описывающий доступные события */
export type SkeletonEmits = {}

/** Type describing available properties / Тип, описывающий доступные свойства */
export interface SkeletonExpose extends ConstrExpose<HTMLDivElement, object> {
  /**
   * Whether the skeleton is currently active / Активен ли скелет в данный момент
   * @returns active status / статус активности
   */
  isActive(): boolean
}

/** Type describing available slots / Тип, описывающий доступные слоты */
export interface SkeletonSlots {
  /** Slot for default skeleton content / Слот для основного содержимого скелета */
  default?(props: SkeletonClassesList): VNode[]
}

/** Type describing subclasses / Тип, описывающий подклассы */
export type SkeletonClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
