import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { OpenStreetMapMarker } from './OpenStreetMapMarker'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type { OpenStreetMapInstance, OpenStreetMapSdk } from '../../types/openStreetMapTypes'

/**
 * Marker collection for OpenStreetMap (Leaflet).
 *
 * Коллекция меток для OpenStreetMap (Leaflet).
 */
export class OpenStreetMapMarkerCollection extends MapMarkerCollectionAbstract<
  OpenStreetMapInstance,
  OpenStreetMapMarker
> {
  /**
   * Constructor
   * @param sdk Leaflet SDK / SDK Leaflet
   * @param map Leaflet map instance / экземпляр карты Leaflet
   */
  constructor(
    protected readonly sdk: OpenStreetMapSdk,
    map: OpenStreetMapInstance
  ) {
    super(map)
  }

  /** Creates an OpenStreetMap marker item / Создаёт метку OpenStreetMap */
  protected createItem(
    id: string,
    map: OpenStreetMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): OpenStreetMapMarker {
    return new OpenStreetMapMarker(this.sdk, id, map, position, options)
  }
}
