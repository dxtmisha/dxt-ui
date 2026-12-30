import type { MapScaleUnit } from '../../types/mapTypes'
import type { TextMapScalePropsInclude } from '../../types/textTypes'

/** MapControlScale design token properties / Свойства дизайн-токенов MapControlScale */
type MapControlScalePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapControlScale component.
 *
 * Базовые свойства компонента MapControlScale.
 */
export type MapControlScalePropsBasic = TextMapScalePropsInclude & {
  /** Explicit latitude override in degrees (falls back to MapContext center) / Явное переопределение широты в градусах */
  latitude?: number
  /** Explicit zoom override (falls back to MapContext zoom) / Явное переопределение уровня масштаба */
  zoom?: number
  /** Distance unit system ('metric' or 'imperial') / Система единиц измерения расстояния ('metric' или 'imperial') */
  unit?: MapScaleUnit
  /** Maximum scale bar width in pixels / Максимальная ширина линейки масштаба в пикселях */
  maxWidth?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapControlScaleProps = MapControlScalePropsBasic & MapControlScalePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapControlScale = {
  unit: 'metric',
  maxWidth: 100,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
