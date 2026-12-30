import type { ConstrBind } from '@dxtmisha/functional'

import type { MapControlGeolocationPropsBasic } from './props'

/** Component registry inclusion contract for MapControlGeolocation / Контракт подключения компонента MapControlGeolocation */
export type MapControlGeolocationComponentInclude = {
  /** MapControlGeolocation component / Компонент кнопки геолокации MapControlGeolocation */
  mapControlGeolocation?: object
}

/** Properties inclusion contract for MapControlGeolocation / Контракт свойств для включения MapControlGeolocation */
export type MapControlGeolocationPropsInclude<
  MapControlGeolocation extends MapControlGeolocationPropsBasic = MapControlGeolocationPropsBasic
> = {
  /** Additional attributes passed to MapControlGeolocation / Дополнительные атрибуты для MapControlGeolocation */
  mapControlGeolocationAttrs?: ConstrBind<MapControlGeolocation>
}
