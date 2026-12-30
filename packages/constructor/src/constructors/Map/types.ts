import type { Ref, ShallowRef } from 'vue'
import type { ConstrClass } from '@dxtmisha/functional'
import type {
  MapBounds,
  MapClickEvent,
  MapCoordinates,
  MapGeolocationOptions,
  MapPadding,
  MapType,
  MapViewAny,
  MapViewportState,
  MapZoom
} from '@dxtmisha/maps'

import type {
  MapErrorEvent,
  MapGeolocationEvent,
  MapMarkerEvent,
  MapSlotData,
  MapStatus
} from '../../types/mapTypes'
import type {
  ModelEmitsCenter,
  ModelEmitsMapType,
  ModelEmitsZoom
} from '../../types/modelTypes'
import type { ButtonComponentInclude } from '../Button'
import type { IconComponentInclude } from '../Icon'
import type { InputPlaceSelectEvent } from '../InputPlace'
import type { MapControlGeolocationComponentInclude } from '../MapControlGeolocation'
import type { MapControlMapTypeComponentInclude } from '../MapControlMapType'
import type { MapControlsComponentInclude } from '../MapControls'
import type { MapControlScaleComponentInclude } from '../MapControlScale'
import type { MapControlSearchComponentInclude } from '../MapControlSearch'
import type { MapControlZoomComponentInclude } from '../MapControlZoom'
import type { ProgressComponentInclude } from '../Progress'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type MapComponents
  = ButtonComponentInclude
    & IconComponentInclude
    & ProgressComponentInclude
    & MapControlsComponentInclude
    & MapControlZoomComponentInclude
    & MapControlGeolocationComponentInclude
    & MapControlMapTypeComponentInclude
    & MapControlScaleComponentInclude
    & MapControlSearchComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type MapEmits
  = ModelEmitsCenter
    & ModelEmitsZoom
    & ModelEmitsMapType
    & {
      /** Emitted when map finishes initial rendering / Событие готовности карты */
      ready: [mapView: MapViewAny]
      /** Emitted when user clicks on the map / Событие клика по карте */
      click: [event: MapClickEvent]
      /** Emitted when map viewport movement completes / Событие завершения перемещения области просмотра */
      moveEnd: [state: MapViewportState]
      /** Emitted when zoom level changes / Событие изменения масштаба */
      zoomChange: [zoom: number]
      /** Emitted when base map layer type changes / Событие изменения типа базового слоя */
      mapTypeChange: [mapType: MapType]
      /** Emitted when any marker is clicked / Событие клика по метке */
      markerClick: [event: MapMarkerEvent]
      /** Emitted when any draggable marker drag ends / Событие завершения перетаскивания метки */
      markerDragEnd: [event: MapMarkerEvent]
      /** Emitted when geolocation succeeds / Событие определения геолокации */
      locate: [event: MapGeolocationEvent]
      /** Emitted when a place is selected in the built-in MapControlSearch / Событие выбора места во встроенном поиске по карте */
      searchSelect: [event: InputPlaceSelectEvent]
      /** Emitted when fullscreen state changes / Событие изменения полноэкранного режима */
      fullscreenChange: [fullscreen: boolean]
      /** Emitted on map initialization or geolocation error / Событие ошибки карты или геолокации */
      error: [event: MapErrorEvent]
    }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface MapExpose {
  /** Current map lifecycle status / Текущий статус жизненного цикла карты */
  status: Ref<MapStatus>
  /** Whether map is rendered and ready / Готова ли карта */
  isReady: Ref<boolean>
  /** Current center coordinates / Текущие координаты центра */
  center: Ref<MapCoordinates | undefined>
  /** Current numeric zoom level / Текущий числовой масштаб */
  zoom: Ref<number>
  /** Current base map layer type / Текущий тип базового слоя карты */
  mapType: Ref<MapType>
  /** Current visible bounds / Текущие видимые границы */
  bounds: Ref<MapBounds | undefined>
  /** Fullscreen state / Состояние полноэкранного режима */
  isFullscreen: Ref<boolean>
  /** Geolocation lookup state / Состояние определения геолокации */
  isLocating: Ref<boolean>
  /** Active underlying map view instance / Активный экземпляр карты провайдера */
  mapView: ShallowRef<MapViewAny | undefined>
  /** Returns active map view instance / Возвращает экземпляр карты провайдера */
  getMapView: () => MapViewAny | undefined
  /** Increases zoom level / Увеличивает масштаб */
  zoomIn: (step?: number) => void
  /** Decreases zoom level / Уменьшает масштаб */
  zoomOut: (step?: number) => void
  /** Sets zoom level / Устанавливает масштаб */
  setZoom: (zoom: MapZoom) => void
  /** Sets center coordinates / Устанавливает центр карты */
  setCenter: (center: MapCoordinates) => void
  /** Changes base layer type / Изменяет тип базового слоя */
  setMapType: (mapType: MapType) => void
  /** Smoothly flies camera to target / Плавно переносит камеру */
  flyTo: (center: MapCoordinates, zoom?: MapZoom) => void
  /** Smoothly pans map to coordinates / Плавно смещает карту */
  panTo: (center: MapCoordinates) => void
  /** Fits viewport to bounds or coordinates / Подстраивает область просмотра под границы или точки */
  fitBounds: (target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number) => void
  /** Fits viewport to all markers / Подстраивает область просмотра под все метки */
  fitMarkers: (padding?: MapPadding | number) => void
  /** Notifies map view about container resize / Уведомляет карту об изменении размеров контейнера */
  resize: () => void
  /** Toggles fullscreen mode / Переключает полноэкранный режим */
  toggleFullscreen: () => Promise<void>
  /** Locates current user position / Определяет текущее местоположение пользователя */
  locateUser: (options?: MapGeolocationOptions, resolvePlace?: boolean, moveMap?: boolean, zoom?: MapZoom) => Promise<MapGeolocationEvent | undefined>
  /** Reloads the map instance / Перезагружает экземпляр карты */
  reload: () => Promise<void>
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface MapSlots {
  /** Default slot for declarative MapMarker, MapOverlay, MapControls, and custom overlays / Основной слот для MapMarker, MapOverlay, MapControls и пользовательского содержимого */
  default?(props: MapSlotData): any
  /** Full custom controls layer replacing built-in auto controls / Полностью пользовательский слой элементов управления */
  controls?(props: MapSlotData): any
  /** Top-start corner custom controls slot / Слот пользовательских контролов в верхнем начальном углу */
  topStart?(props: MapSlotData): any
  /** Top-end corner custom controls slot / Слот пользовательских контролов в верхнем конечном углу */
  topEnd?(props: MapSlotData): any
  /** Bottom-start corner custom controls slot / Слот пользовательских контролов в нижнем начальном углу */
  bottomStart?(props: MapSlotData): any
  /** Bottom-end corner custom controls slot / Слот пользовательских контролов в нижнем конечном углу */
  bottomEnd?(props: MapSlotData): any
  /** Persistent overlay slot rendered above the canvas / Постоянный оверлей поверх карты */
  overlay?(props: MapSlotData): any
  /** Custom loading state slot / Пользовательский слот загрузки */
  loading?(props: MapSlotData): any
  /** Custom error state slot / Пользовательский слот ошибки */
  error?(props: MapSlotData): any
  /** Custom empty state slot / Пользовательский слот пустого состояния */
  empty?(props: MapSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type MapClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  stage: string
  canvas: string
  controls: string
  controlsTopStart: string
  controlsTopEnd: string
  controlsBottomStart: string
  controlsBottomEnd: string
  overlay: string
  loading: string
  error: string
  empty: string
  // :classes [!] System label / Системная метка
}
