import type { ConstrBind } from '@dxtmisha/functional'
import type { MapType } from '@dxtmisha/maps'

import type { MapControlMapTypePropsBasic } from './props'

/**
 * Display mode of MapControlMapType ('menu' dropdown or 'buttons' segmented bar) /
 * Режим отображения MapControlMapType (выпадающее меню 'menu' или группа кнопок 'buttons')
 */
export type MapControlMapTypeMode = 'menu' | 'buttons'

/**
 * Single localized layer option item /
 * Один локализованный вариант слоя карты
 */
export type MapControlMapTypeOption = {
  /** Base map layer type identifier / Идентификатор типа базового слоя */
  readonly value: MapType
  /** Localized display label / Локализованная подпись */
  readonly label: string
  /** Whether this layer is currently active / Активен ли этот слой в данный момент */
  readonly selected: boolean
}

/** Component registry inclusion contract for MapControlMapType / Контракт подключения компонента MapControlMapType */
export type MapControlMapTypeComponentInclude = {
  /** MapControlMapType component / Компонент переключения типа карты MapControlMapType */
  mapControlMapType?: object
}

/** Properties inclusion contract for MapControlMapType / Контракт свойств для включения MapControlMapType */
export type MapControlMapTypePropsInclude<
  MapControlMapType extends MapControlMapTypePropsBasic = MapControlMapTypePropsBasic
> = {
  /** Additional attributes passed to MapControlMapType / Дополнительные атрибуты для MapControlMapType */
  mapControlMapTypeAttrs?: ConstrBind<MapControlMapType>
}
