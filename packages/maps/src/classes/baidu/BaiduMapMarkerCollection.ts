import { MapMarkerCollectionAbstract } from '../abstract/MapMarkerCollectionAbstract'
import { BaiduMapMarker } from './BaiduMapMarker'
import type { BaiduMapLoader } from './BaiduMapLoader'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type { BaiduMapInstance, BaiduMapsSdk } from '../../types/baiduMapsTypes'

/**
 * Marker collection for Baidu Maps JS API GL.
 *
 * Коллекция меток для Baidu Maps JS API GL.
 */
export class BaiduMapMarkerCollection extends MapMarkerCollectionAbstract<BaiduMapInstance, BaiduMapMarker> {
  /**
   * Constructor
   * @param loader Baidu loader / загрузчик Baidu
   * @param sdk Baidu SDK / SDK Baidu
   * @param map Baidu map instance / экземпляр карты Baidu
   */
  constructor(
    protected readonly loader: BaiduMapLoader,
    protected readonly sdk: BaiduMapsSdk,
    map: BaiduMapInstance
  ) {
    super(map)
  }

  /** Creates a Baidu marker item / Создаёт метку Baidu */
  protected createItem(
    id: string,
    map: BaiduMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ): BaiduMapMarker {
    return new BaiduMapMarker(this.loader, this.sdk, id, map, position, options)
  }
}
