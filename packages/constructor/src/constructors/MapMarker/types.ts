import type { ConstrClass } from '@dxtmisha/functional'

import type { MapMarkerEvent } from '../../types/mapTypes'
import type { ModelEmitsCoordinates } from '../../types/modelTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapMarkerComponents = {}

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapMarkerEmits
  = ModelEmitsCoordinates
    & {
      /** Emitted when the marker is clicked / Событие клика по метке */
      click: [event: MapMarkerEvent]
      /** Emitted when dragging the marker completes / Событие завершения перетаскивания метки */
      dragEnd: [event: MapMarkerEvent]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapMarkerExpose {
  /** Returns resolved marker identifier / Возвращает идентификатор метки */
  getId: () => string
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapMarkerSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapMarkerClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
