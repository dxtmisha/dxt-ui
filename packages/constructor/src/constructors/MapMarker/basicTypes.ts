import type { ConstrBind } from '@dxtmisha/functional'

import type { MapMarkerPropsBasic } from './props'

/** Component registry inclusion contract for MapMarker / Контракт подключения компонента MapMarker */
export type MapMarkerComponentInclude = {
  /** MapMarker component / Компонент декларативной метки MapMarker */
  mapMarker?: object
}

/** Properties inclusion contract for MapMarker / Контракт свойств для включения MapMarker */
export type MapMarkerPropsInclude<
  MapMarker extends MapMarkerPropsBasic = MapMarkerPropsBasic
> = {
  /** Additional attributes passed to MapMarker / Дополнительные атрибуты для MapMarker */
  mapMarkerAttrs?: ConstrBind<MapMarker>
}
