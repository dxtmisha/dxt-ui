import type {
  MapCoordinates,
  MapMarkerIcon
} from '@dxtmisha/maps'

import type { ModelPropsCoordinates } from '../../types/modelTypes'

/** MapMarker design token properties / Свойства дизайн-токенов MapMarker */
type MapMarkerPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapMarker component.
 *
 * Базовые свойства компонента MapMarker.
 */
export type MapMarkerPropsBasic = ModelPropsCoordinates<MapCoordinates | undefined> & {
  /** Stable identifier of the marker / Постоянный идентификатор метки */
  id?: string
  /** Tooltip or accessible title / Подсказка или доступный заголовок */
  title?: string
  /** Popup description text / Текст описания во всплывающем окне */
  description?: string
  /** Short text label rendered on the marker / Короткая подпись на метке */
  label?: string
  /** Custom marker icon configuration / Параметры пользовательской иконки */
  icon?: MapMarkerIcon
  /** Accent color of the default marker / Основной цвет метки по умолчанию */
  color?: string
  /** Whether the marker can be dragged / Можно ли перетаскивать метку */
  draggable?: boolean
  /** Stacking order / Порядок наложения */
  zIndex?: number
  /** Whether to open the marker popup automatically / Открывать ли всплывающее окно автоматически */
  openPopup?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapMarkerProps = MapMarkerPropsBasic & MapMarkerPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapMarker = {
  draggable: false,
  openPopup: false,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
