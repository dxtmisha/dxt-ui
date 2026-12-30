import type { ConstrClass } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { MapControlGeolocationComponentInclude } from '../MapControlGeolocation'
import type { MapControlMapTypeComponentInclude } from '../MapControlMapType'
import type { MapControlScaleComponentInclude } from '../MapControlScale'
import type { MapControlZoomComponentInclude } from '../MapControlZoom'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapControlsComponents
  = ButtonComponentInclude
    & MapControlZoomComponentInclude
    & MapControlGeolocationComponentInclude
    & MapControlMapTypeComponentInclude
    & MapControlScaleComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapControlsEmits = {
  /** Emitted when fit-markers button is clicked / Событие нажатия кнопки показа всех меток */
  fitMarkers: []
  /** Emitted when fullscreen toggle button is clicked / Событие переключения полноэкранного режима */
  fullscreenToggle: [fullscreen: boolean]
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapControlsExpose {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapControlsSlots {
  /** Custom composed map controls rendered inside the toolbar / Пользовательские контролы карты внутри панели */
  default?(props: { disabled: boolean, isFullscreen: boolean }): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapControlsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  item: string
  button: string
  // :classes [!] System label / Системная метка
}
