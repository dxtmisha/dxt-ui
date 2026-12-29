import type { ConstrClass } from '@dxtmisha/functional'

import type {
  ModalComponents,
  ModalEmits,
  ModalExpose,
  ModalSlots
} from '../Modal'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type DrawerComponents = ModalComponents

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type DrawerEmits = ModalEmits

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface DrawerExpose extends ModalExpose {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface DrawerSlots extends ModalSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type DrawerClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  title: string
  header: string
  body: string
  footer: string
  // :classes [!] System label / Системная метка
}
