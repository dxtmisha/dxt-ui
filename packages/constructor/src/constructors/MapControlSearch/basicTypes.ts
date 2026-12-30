import type { ConstrBind } from '@dxtmisha/functional'
import type { MapCoordinates, MapPlaceData } from '@dxtmisha/maps'

import type { InputPlaceValue } from '../InputPlace'
import type { MapControlSearchPropsBasic } from './props'

/**
 * Slot context passed to the MapControlSearch `#default` slot /
 * Контекст, передаваемый в слот `#default` компонента MapControlSearch
 */
export type MapControlSearchSlotData = {
  /** Current search value / Текущее значение поиска */
  readonly value: InputPlaceValue
  /** Last resolved place snapshot / Последний найденный снимок данных о месте */
  readonly place?: MapPlaceData
  /** Last resolved coordinates / Последние найденные координаты */
  readonly coordinates?: MapCoordinates
  /** Whether the control is disabled / Отключён ли контрол */
  readonly disabled: boolean
  /** Clears search input and removes the search marker / Очищает поиск и убирает маркер результата */
  readonly clear: () => void
}

/** Component registry inclusion contract for MapControlSearch / Контракт подключения компонента MapControlSearch */
export type MapControlSearchComponentInclude = {
  /** MapControlSearch component / Компонент поиска мест на карте MapControlSearch */
  mapControlSearch?: object
}

/** Properties inclusion contract for MapControlSearch / Контракт свойств для включения MapControlSearch */
export type MapControlSearchPropsInclude<
  MapControlSearch extends MapControlSearchPropsBasic = MapControlSearchPropsBasic
> = {
  /** Additional attributes passed to MapControlSearch / Дополнительные атрибуты для MapControlSearch */
  mapControlSearchAttrs?: ConstrBind<MapControlSearch>
}
