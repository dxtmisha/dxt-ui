import type { ConstrBind } from '@dxtmisha/functional'

import type { MapControlZoomPropsBasic } from './props'

/** Component registry inclusion contract for MapControlZoom / Контракт подключения компонента MapControlZoom */
export type MapControlZoomComponentInclude = {
  /** MapControlZoom component / Компонент кнопок масштаба MapControlZoom */
  mapControlZoom?: object
}

/** Properties inclusion contract for MapControlZoom / Контракт свойств для включения MapControlZoom */
export type MapControlZoomPropsInclude<
  MapControlZoom extends MapControlZoomPropsBasic = MapControlZoomPropsBasic
> = {
  /** Additional attributes passed to MapControlZoom / Дополнительные атрибуты для MapControlZoom */
  mapControlZoomAttrs?: ConstrBind<MapControlZoom>
}
