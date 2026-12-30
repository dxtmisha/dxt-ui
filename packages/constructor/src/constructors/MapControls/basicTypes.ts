import type { ConstrBind } from '@dxtmisha/functional'

import type { MapControlsPropsBasic } from './props'

/** Component registry inclusion contract for MapControls / Контракт подключения компонента MapControls */
export type MapControlsComponentInclude = {
  /** MapControls component / Компонент группы управления картой MapControls */
  mapControls?: object
}

/** Properties inclusion contract for MapControls / Контракт свойств для включения MapControls */
export type MapControlsPropsInclude<
  MapControls extends MapControlsPropsBasic = MapControlsPropsBasic
> = {
  /** Additional attributes passed to MapControls / Дополнительные атрибуты для MapControls */
  mapControlsAttrs?: ConstrBind<MapControls>
}
