import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  TwoGisMapInstance,
  TwoGisMarkerInstance,
  TwoGisSdk
} from '../../types/twoGisTypes'

/**
 * Marker implementation for 2GIS MapGL JS API.
 *
 * Реализация метки для 2GIS MapGL JS API.
 */
export class TwoGisMapMarker extends MapMarkerAbstract<TwoGisMapInstance, TwoGisMarkerInstance> {
  /** Stored click listener / Сохранённый обработчик клика */
  private clickHandler?: () => void

  /**
   * Constructor
   * @param sdk 2GIS MapGL SDK / SDK 2GIS MapGL
   * @param id marker identifier / идентификатор метки
   * @param map 2GIS map instance / экземпляр карты 2GIS
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly sdk: TwoGisSdk,
    id: string,
    map: TwoGisMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ) {
    super(id, map, position, options)
  }

  /** Moves the 2GIS marker / Перемещает метку 2GIS */
  protected updateMarker(marker: TwoGisMarkerInstance, position: MapCoordinates): void {
    marker.setCoordinates([position.longitude, position.latitude])
  }

  /** Creates a 2GIS MapGL marker / Создаёт метку 2GIS MapGL */
  protected async createMarker(
    map: TwoGisMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<TwoGisMarkerInstance | undefined> {
    const markerOptions: Record<string, unknown> = {
      coordinates: [position.longitude, position.latitude],
      ...(options.label && { label: { text: options.label } }),
      ...(options.zIndex !== undefined && { zIndex: options.zIndex })
    }

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      markerOptions.icon = options.icon.url

      if (options.icon.width !== undefined && options.icon.height !== undefined) {
        markerOptions.size = [options.icon.width, options.icon.height]
      }
    }

    const marker = new this.sdk.Marker(map, markerOptions)
    this.clickHandler = (): void => this.emitClick()
    marker.on('click', this.clickHandler)

    return marker
  }

  /** Destroys the 2GIS marker and listeners / Удаляет метку 2GIS и слушатели */
  protected destroyMarker(marker: TwoGisMarkerInstance): void {
    if (this.clickHandler) {
      marker.off?.('click', this.clickHandler)
      this.clickHandler = undefined
    }

    marker.destroy()
  }
}
