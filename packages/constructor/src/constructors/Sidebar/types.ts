import type { ConstrClass } from '@dxtmisha/functional'

import type { SidebarSlotProps } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type SidebarComponents = {
}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type SidebarEmits = {
  'update:open': [value: boolean]
  'update:modelOpen': [value: boolean]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface SidebarExpose {
  /** Reactive state of panel visibility / Реактивное состояние видимости панели */
  getOpen(): boolean
  /** Sets the panel open state / Устанавливает состояние открытия панели */
  setOpen(open: boolean): void
  /** Transition to opening state / Переход в состояние открытия */
  toOpen(): void
  /** Transition to closing state / Переход в состояние закрытия */
  toClose(): void
  /** Request to switch the panel / Запрос на переключение панели */
  toggle(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface SidebarSlots {
  /** Content of the panel / Содержимое панели */
  default?(props: SidebarSlotProps): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type SidebarClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  backdrop: string
  panel: string
  // :classes [!] System label / Системная метка
}
