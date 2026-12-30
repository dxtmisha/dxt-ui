import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { AmapMapMarker } from './AmapMapMarker'
import type { AmapMapLoader } from './AmapMapLoader'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type { AmapMapInstance, AmapSdk } from '../../types/amapTypes'

/**
 * Marker collection for AMap (Gaode) JS API 2.0.
 *
 * Коллекция меток для AMap (Gaode) JS API 2.0.
 */
export class AmapMapMarkerCollection extends MapMarkerCollectionAbstract<AmapMapInstance, AmapMapMarker> {
  /**
   * Constructor
   * @param loader AMap loader / загрузчик AMap
   * @param sdk AMap SDK / SDK AMap
   * @param map AMap instance / экземпляр карты AMap
   */
  constructor(
    protected readonly loader: AmapMapLoader,
    protected readonly sdk: AmapSdk,
    map: AmapMapInstance
  ) {
    super(map)
  }

  /** Creates an AMap marker item / Создаёт метку AMap */
  protected createItem(
    id: string,
    map: AmapMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): AmapMapMarker {
    return new AmapMapMarker(this.loader, this.sdk, id, map, position, options)
  }
}
