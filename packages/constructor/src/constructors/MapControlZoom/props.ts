import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconValue } from '../Icon'

import type { MapControlDirection } from '../../types/mapTypes'
import type {
  TextMapControlsPropsInclude,
  TextZoomInPropsInclude,
  TextZoomOutPropsInclude
} from '../../types/textTypes'

/** MapControlZoom design token properties / Свойства дизайн-токенов MapControlZoom */
type MapControlZoomPropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapControlZoom component.
 *
 * Базовые свойства компонента MapControlZoom.
 */
export type MapControlZoomPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & TextMapControlsPropsInclude
  & TextZoomInPropsInclude
  & TextZoomOutPropsInclude
  & {
    /** Explicit current zoom override (falls back to MapContext) / Явное переопределение текущего масштаба */
    zoom?: number
    /** Explicit minimum zoom override / Явное переопределение минимального масштаба */
    minZoom?: number
    /** Explicit maximum zoom override / Явное переопределение максимального масштаба */
    maxZoom?: number
    /** Zoom increment/decrement step / Шаг изменения масштаба */
    step?: number
    /** Whether to render the numeric zoom readout between buttons / Показывать ли текущее числовое значение масштаба */
    showLevel?: boolean
    /** Layout direction / Направление размещения кнопок */
    direction?: MapControlDirection
    /** Disabled state / Отключённое состояние */
    disabled?: boolean
    /** Custom icon for zoom in button / Пользовательская иконка кнопки увеличения */
    iconZoomIn?: IconValue
    /** Custom icon for zoom out button / Пользовательская иконка кнопки уменьшения */
    iconZoomOut?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapControlZoomProps = MapControlZoomPropsBasic & MapControlZoomPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapControlZoom = {
  step: 1,
  showLevel: false,
  iconZoomIn: 'add',
  iconZoomOut: 'remove',
  ...{
    // :default [!] System label / Системная метка
    direction: 'vertical'
    // :default [!] System label / Системная метка
  }
}
