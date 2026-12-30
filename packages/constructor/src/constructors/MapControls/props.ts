import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconValue } from '../Icon'
import type { MapControlGeolocationPropsBasic, MapControlGeolocationPropsInclude } from '../MapControlGeolocation'
import type { MapControlMapTypePropsBasic, MapControlMapTypePropsInclude } from '../MapControlMapType'
import type { MapControlScalePropsBasic, MapControlScalePropsInclude } from '../MapControlScale'
import type { MapControlZoomPropsBasic, MapControlZoomPropsInclude } from '../MapControlZoom'

import type { MapControlDirection, MapControlPosition } from '../../types/mapTypes'
import type {
  TextMapControlsPropsInclude,
  TextMapFitMarkersPropsInclude,
  TextMapFullscreenExitPropsInclude,
  TextMapFullscreenPropsInclude
} from '../../types/textTypes'

/** MapControls design token properties / Свойства дизайн-токенов MapControls */
type MapControlsPropsToken = {
  // :type [!] System label / Системная метка
  position?: 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd'
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapControls component.
 *
 * Базовые свойства компонента MapControls.
 */
export type MapControlsPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  MapControlZoom extends MapControlZoomPropsBasic = MapControlZoomPropsBasic,
  MapControlGeolocation extends MapControlGeolocationPropsBasic = MapControlGeolocationPropsBasic,
  MapControlMapType extends MapControlMapTypePropsBasic = MapControlMapTypePropsBasic,
  MapControlScale extends MapControlScalePropsBasic = MapControlScalePropsBasic
> = ButtonPropsInclude<Button>
  & MapControlZoomPropsInclude<MapControlZoom>
  & MapControlGeolocationPropsInclude<MapControlGeolocation>
  & MapControlMapTypePropsInclude<MapControlMapType>
  & MapControlScalePropsInclude<MapControlScale>
  & TextMapControlsPropsInclude
  & TextMapFitMarkersPropsInclude
  & TextMapFullscreenPropsInclude
  & TextMapFullscreenExitPropsInclude
  & {
    /** Corner anchor position inside Map / Угловая позиция размещения внутри Map */
    position?: MapControlPosition
    /** Flex layout direction of controls / Направление расположения элементов управления */
    direction?: MapControlDirection
    /** Disabled state / Отключённое состояние */
    disabled?: boolean
    /** Auto-render zoom in/out control / Автоматически отображать контрол масштабирования */
    showZoom?: boolean
    /** Auto-render geolocation control / Автоматически отображать контрол геолокации */
    showGeolocation?: boolean
    /** Auto-render map type switcher control / Автоматически отображать переключатель типа карты */
    showMapType?: boolean
    /** Auto-render geodesic scale bar control / Автоматически отображать линейку масштаба */
    showScale?: boolean
    /** Auto-render fullscreen toggle button / Автоматически отображать кнопку полноэкранного режима */
    showFullscreen?: boolean
    /** Auto-render fit-all-markers button / Автоматически отображать кнопку показа всех меток */
    showFitMarkers?: boolean
    /** Custom icon for fullscreen button / Пользовательская иконка входа в полноэкранный режим */
    iconFullscreen?: IconValue
    /** Custom icon for exit fullscreen button / Пользовательская иконка выхода из полноэкранного режима */
    iconFullscreenExit?: IconValue
    /** Custom icon for fit-all-markers button / Пользовательская иконка кнопки показа всех меток */
    iconFitMarkers?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapControlsProps = MapControlsPropsBasic & MapControlsPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapControls = {
  showZoom: true,
  showGeolocation: false,
  showMapType: false,
  showScale: false,
  showFullscreen: false,
  showFitMarkers: false,
  iconFullscreen: 'fullscreen',
  iconFullscreenExit: 'fullscreen_exit',
  iconFitMarkers: 'fit_screen',
  ...{
    // :default [!] System label / Системная метка
    position: 'topEnd',
    direction: 'vertical'
    // :default [!] System label / Системная метка
  }
}
