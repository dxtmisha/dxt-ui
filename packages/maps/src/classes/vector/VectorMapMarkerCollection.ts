import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { VectorMapMarker } from './VectorMapMarker'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type { VectorMapInstance, VectorMapSdk } from '../../types/vectorMapTypes'

/**
 * Marker collection shared by Vector GL map providers (Mapbox GL, Goong JS, Vietmap GL).
 *
 * Коллекция меток, общая для Vector GL провайдеров (Mapbox GL, Goong JS, Vietmap GL).
 */
export class VectorMapMarkerCollection extends MapMarkerCollectionAbstract<VectorMapInstance, VectorMapMarker> {
  /**
   * Constructor
   * @param sdk provider Vector GL SDK / SDK провайдера
   * @param map provider map instance / экземпляр карты
   */
  constructor(
    protected readonly sdk: VectorMapSdk,
    map: VectorMapInstance
  ) {
    super(map)
  }

  /**
   * Creates a Vector GL marker item.
   *
   * Создаёт экземпляр метки Vector GL.
   */
  protected createItem(
    id: string,
    map: VectorMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): VectorMapMarker {
    return new VectorMapMarker(this.sdk, id, map, position, options)
  }
}
