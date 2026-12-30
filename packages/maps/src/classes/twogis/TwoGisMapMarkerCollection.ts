import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { TwoGisMapMarker } from './TwoGisMapMarker'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type { TwoGisMapInstance, TwoGisSdk } from '../../types/twoGisTypes'

/**
 * Marker collection for 2GIS MapGL JS API.
 *
 * Коллекция меток для 2GIS MapGL JS API.
 */
export class TwoGisMapMarkerCollection extends MapMarkerCollectionAbstract<
  TwoGisMapInstance,
  TwoGisMapMarker
> {
  /**
   * Constructor
   * @param sdk 2GIS MapGL SDK / SDK 2GIS MapGL
   * @param map 2GIS map instance / экземпляр карты 2GIS
   */
  constructor(
    protected readonly sdk: TwoGisSdk,
    map: TwoGisMapInstance
  ) {
    super(map)
  }

  /** Creates a 2GIS marker item / Создаёт метку 2GIS */
  protected createItem(
    id: string,
    map: TwoGisMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): TwoGisMapMarker {
    return new TwoGisMapMarker(this.sdk, id, map, position, options)
  }
}
