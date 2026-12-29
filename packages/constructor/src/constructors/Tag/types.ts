import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { IconComponentInclude } from '../Icon'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type TagComponents = IconComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type TagEmits = {
  /** Emitted when the close button is clicked / Испускается при нажатии кнопки закрытия */
  close: [event: MouseEvent]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface TagExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface TagSlots {
  /** Default slot for label content / Основной слот для текста метки */
  default?(): any
  /** Custom icon slot / Пользовательский слот иконки */
  icon?(): any
  /** Custom close button slot / Пользовательский слот кнопки закрытия */
  close?(props: { close: (event: MouseEvent) => void }): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type TagClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  indicator: string
  icon: string
  label: string
  close: string
  // :classes [!] System label / Системная метка
}
