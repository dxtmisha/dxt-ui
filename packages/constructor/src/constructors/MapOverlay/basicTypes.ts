import type { ConstrBind } from '@dxtmisha/functional'

import type { MapOverlayPropsBasic } from './props'

/** Component registry inclusion contract for MapOverlay / Контракт подключения компонента MapOverlay */
export type MapOverlayComponentInclude = {
  /** MapOverlay component / Компонент геометрического слоя карты MapOverlay */
  mapOverlay?: object
}

/** Properties inclusion contract for MapOverlay / Контракт свойств для включения MapOverlay */
export type MapOverlayPropsInclude<
  MapOverlay extends MapOverlayPropsBasic = MapOverlayPropsBasic
> = {
  /** Additional attributes passed to MapOverlay / Дополнительные атрибуты для MapOverlay */
  mapOverlayAttrs?: ConstrBind<MapOverlay>
}
