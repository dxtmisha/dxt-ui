import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { YandexMapMarker } from './YandexMapMarker'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type { YandexMapInstance, YandexMapsSdk } from '../../types/yandexMapsTypes'

/**
 * Marker collection for Yandex Maps JS API v3.
 *
 * Коллекция меток для Yandex Maps JS API v3.
 */
export class YandexMapMarkerCollection extends MapMarkerCollectionAbstract<YandexMapInstance, YandexMapMarker> {
  /**
   * Constructor
   * @param sdk Yandex Maps v3 SDK / SDK Yandex Maps v3
   * @param map Yandex map instance / экземпляр карты Yandex
   */
  constructor(
    protected readonly sdk: YandexMapsSdk,
    map: YandexMapInstance
  ) {
    super(map)
  }

  /** Creates a Yandex marker item / Создаёт метку Yandex */
  protected createItem(
    id: string,
    map: YandexMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): YandexMapMarker {
    return new YandexMapMarker(this.sdk, id, map, position, options)
  }
}
