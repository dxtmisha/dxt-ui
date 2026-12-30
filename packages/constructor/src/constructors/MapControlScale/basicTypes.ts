import type { ConstrBind } from '@dxtmisha/functional'

import type { MapControlScalePropsBasic } from './props'

/** Component registry inclusion contract for MapControlScale / Контракт подключения компонента MapControlScale */
export type MapControlScaleComponentInclude = {
  /** MapControlScale component / Компонент линейки масштаба MapControlScale */
  mapControlScale?: object
}

/** Properties inclusion contract for MapControlScale / Контракт свойств для включения MapControlScale */
export type MapControlScalePropsInclude<
  MapControlScale extends MapControlScalePropsBasic = MapControlScalePropsBasic
> = {
  /** Additional attributes passed to MapControlScale / Дополнительные атрибуты для MapControlScale */
  mapControlScaleAttrs?: ConstrBind<MapControlScale>
}
