import type { ConstrBind } from '@dxtmisha/functional'

import type { MapPropsBasic } from './props'

export {
  MAP_CONTEXT_KEY,
  type MapCircleItem,
  type MapContext,
  type MapControlDirection,
  type MapControlPosition,
  type MapControlsMode,
  type MapErrorEvent,
  type MapGeolocationContract,
  type MapGeolocationEvent,
  type MapMarkerEvent,
  type MapMarkerItem,
  type MapOverlayItem,
  type MapOverlayType,
  type MapPolygonItem,
  type MapPolylineItem,
  type MapScaleBarResult,
  type MapScaleUnit,
  type MapSlotData,
  type MapStatus
} from '../../types/mapTypes'

/** Component registry inclusion contract for Map / Контракт подключения компонента Map */
export type MapComponentInclude = {
  /** Map component / Компонент интерактивной карты Map */
  map?: object
}

/** Properties inclusion contract for Map / Контракт свойств для включения Map */
export type MapPropsInclude<
  Map extends MapPropsBasic = MapPropsBasic
> = {
  /** Additional attributes passed to Map / Дополнительные атрибуты для Map */
  mapAttrs?: ConstrBind<Map>
}
