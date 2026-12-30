import type { ConstrClass } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapControlZoomComponents = ButtonComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapControlZoomEmits = {
  /** Emitted when zoom-in button is clicked / Событие нажатия кнопки увеличения масштаба */
  zoomIn: [zoom: number]
  /** Emitted when zoom-out button is clicked / Событие нажатия кнопки уменьшения масштаба */
  zoomOut: [zoom: number]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapControlZoomExpose {
  /** Triggers zoom in action / Выполняет увеличение масштаба */
  zoomIn: () => void
  /** Triggers zoom out action / Выполняет уменьшение масштаба */
  zoomOut: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapControlZoomSlots {
  /** Custom zoom-in button content / Пользовательское содержимое кнопки увеличения */
  zoomIn?(props: { zoom: number, disabled: boolean }): any
  /** Custom zoom-out button content / Пользовательское содержимое кнопки уменьшения */
  zoomOut?(props: { zoom: number, disabled: boolean }): any
  /** Custom zoom level indicator content / Пользовательское содержимое индикатора масштаба */
  level?(props: { zoom: number }): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapControlZoomClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  button: string
  level: string
  // :classes [!] System label / Системная метка
}
