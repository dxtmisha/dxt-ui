import type { MapType } from '@dxtmisha/maps'

import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconValue } from '../Icon'
import type { MenuPropsBasic, MenuPropsInclude } from '../Menu'

import type { MapControlDirection } from '../../types/mapTypes'
import type { ModelPropsMapType } from '../../types/modelTypes'
import type {
  TextMapHybridPropsInclude,
  TextMapRoadmapPropsInclude,
  TextMapSatellitePropsInclude,
  TextMapTerrainPropsInclude,
  TextMapTypePropsInclude
} from '../../types/textTypes'
import type { MapControlMapTypeMode } from './basicTypes'

/** MapControlMapType design token properties / Свойства дизайн-токенов MapControlMapType */
type MapControlMapTypePropsToken = {
  // :type [!] System label / Системная метка
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapControlMapType component.
 *
 * Базовые свойства компонента MapControlMapType.
 */
export type MapControlMapTypePropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic
> = ButtonPropsInclude<Button>
  & MenuPropsInclude<Menu>
  & ModelPropsMapType
  & TextMapTypePropsInclude
  & TextMapRoadmapPropsInclude
  & TextMapSatellitePropsInclude
  & TextMapHybridPropsInclude
  & TextMapTerrainPropsInclude
  & {
    /** Available map layer types shown to the user / Доступные типы слоёв карты для выбора */
    types?: readonly MapType[]
    /** Presentation mode ('menu' dropdown or inline 'buttons') / Режим отображения ('menu' или кнопки 'buttons') */
    mode?: MapControlMapTypeMode
    /** Layout direction in buttons mode / Направление размещения в режиме кнопок */
    direction?: MapControlDirection
    /** Disabled state / Отключённое состояние */
    disabled?: boolean
    /** Custom icon for menu trigger button / Пользовательская иконка кнопки открытия меню слоёв */
    iconMapType?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapControlMapTypeProps = MapControlMapTypePropsBasic & MapControlMapTypePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapControlMapType = {
  mode: 'menu',
  iconMapType: 'layers',
  ...{
    // :default [!] System label / Системная метка
    direction: 'horizontal'
    // :default [!] System label / Системная метка
  }
}
