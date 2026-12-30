import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { BaiduMapLoader } from './BaiduMapLoader'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  BaiduInfoWindowInstance,
  BaiduMapInstance,
  BaiduMarkerInstance,
  BaiduMapsSdk
} from '../../types/baiduMapsTypes'

/**
 * Marker implementation for Baidu Maps JS API GL.
 *
 * Реализация метки для Baidu Maps JS API GL.
 */
export class BaiduMapMarker extends MapMarkerAbstract<BaiduMapInstance, BaiduMarkerInstance> {
  /** Native info window instance / Нативное окно информации */
  private infoWindow?: BaiduInfoWindowInstance

  /** Stored click listener / Сохранённый обработчик клика */
  private clickHandler?: () => void

  /** Stored dragend listener / Сохранённый обработчик окончания перетаскивания */
  private dragEndHandler?: () => void

  /**
   * Constructor
   * @param loader Baidu loader / загрузчик Baidu
   * @param sdk Baidu SDK / SDK Baidu
   * @param id marker identifier / идентификатор метки
   * @param map Baidu map instance / экземпляр карты Baidu
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly loader: BaiduMapLoader,
    protected readonly sdk: BaiduMapsSdk,
    id: string,
    map: BaiduMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ) {
    super(id, map, position, options)
  }

  /** Updates draggable state / Обновляет перетаскиваемость */
  protected updateDraggable(marker: BaiduMarkerInstance, draggable: boolean): void {
    if (draggable) {
      marker.enableDragging()
    } else {
      marker.disableDragging()
    }
  }

  /** Moves the Baidu marker / Перемещает метку Baidu */
  protected updateMarker(marker: BaiduMarkerInstance, position: MapCoordinates): void {
    const providerCoords = this.loader.toProviderCoordinates(position)
    marker.setPosition(new this.sdk.Point(providerCoords.longitude, providerCoords.latitude))
  }

  /** Creates a Baidu marker with safe info window / Создаёт метку Baidu */
  protected async createMarker(
    map: BaiduMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<BaiduMarkerInstance | undefined> {
    const providerCoords = this.loader.toProviderCoordinates(position)
    const point = new this.sdk.Point(providerCoords.longitude, providerCoords.latitude)
    const markerOptions: Record<string, unknown> = {
      enableDragging: Boolean(options.draggable),
      ...(options.title && { title: options.title })
    }

    if (options.icon && isSafeMapUrl(options.icon.url) && this.sdk.Icon && this.sdk.Size) {
      markerOptions.icon = new this.sdk.Icon(
        options.icon.url,
        new this.sdk.Size(options.icon.width ?? 32, options.icon.height ?? 32)
      )
    }

    const marker = new this.sdk.Marker(point, markerOptions)
    map.addOverlay(marker)

    if (options.description) {
      const content = document.createElement('div')
      content.textContent = options.description
      this.infoWindow = new this.sdk.InfoWindow(content, {
        title: options.title ?? ''
      })
    }

    this.clickHandler = (): void => {
      if (this.infoWindow) {
        map.openInfoWindow(this.infoWindow, marker.getPosition())
      }

      this.emitClick()
    }
    this.dragEndHandler = (): void => {
      const current = marker.getPosition()
      this.emitDragEnd(
        this.loader.fromProviderCoordinates({ latitude: current.lat, longitude: current.lng })
      )
    }

    marker.addEventListener('click', this.clickHandler)
    marker.addEventListener('dragend', this.dragEndHandler)

    return marker
  }

  /** Destroys the Baidu marker and listeners / Удаляет метку и слушатели */
  protected destroyMarker(marker: BaiduMarkerInstance): void {
    if (this.clickHandler) {
      marker.removeEventListener('click', this.clickHandler)
      this.clickHandler = undefined
    }

    if (this.dragEndHandler) {
      marker.removeEventListener('dragend', this.dragEndHandler)
      this.dragEndHandler = undefined
    }

    this.infoWindow = undefined
    this.map.removeOverlay(marker)
  }

  /** Closes active info window / Закрывает окно информации */
  protected hideMarkerPopup(): void {
    this.map.closeInfoWindow()
  }

  /** Opens marker info window / Открывает окно информации */
  protected showMarkerPopup(marker: BaiduMarkerInstance): void {
    if (this.infoWindow) {
      this.map.openInfoWindow(this.infoWindow, marker.getPosition())
    }
  }
}
