import { isDomRuntime, isFilled } from '@dxtmisha/functional-basic'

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

/** Default icon dimension in pixels / Размер иконки метки по умолчанию в пикселях */
const DEFAULT_ICON_SIZE = 32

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

  /** Whether this marker's info window is currently open / Открыто ли окно информации этой метки */
  private isPopupOpen = false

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
    const providerPosition = this.loader.toProviderCoordinates(position)
    marker.setPosition(new this.sdk.Point(providerPosition.longitude, providerPosition.latitude))
  }

  /** Creates a Baidu marker with safe info window / Создаёт метку Baidu */
  protected async createMarker(
    map: BaiduMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<BaiduMarkerInstance | undefined> {
    const providerPosition = this.loader.toProviderCoordinates(position)
    const point = new this.sdk.Point(providerPosition.longitude, providerPosition.latitude)
    const markerOptions: Record<string, unknown> = {
      enableDragging: Boolean(options.draggable),
      ...(options.title !== undefined && { title: options.title })
    }

    if (options.icon && isSafeMapUrl(options.icon.url) && this.sdk.Icon && this.sdk.Size) {
      const width = options.icon.width
      const height = options.icon.height
      const safeWidth = width !== undefined && Number.isFinite(width) && width > 0 ? width : DEFAULT_ICON_SIZE
      const safeHeight = height !== undefined && Number.isFinite(height) && height > 0 ? height : DEFAULT_ICON_SIZE
      markerOptions.icon = new this.sdk.Icon(
        options.icon.url.trim(),
        new this.sdk.Size(safeWidth, safeHeight)
      )
    }

    const marker = new this.sdk.Marker(point, markerOptions)
    const labelText = options.label?.trim()

    if (isFilled(labelText) && this.sdk.Label && marker.setLabel) {
      marker.setLabel(new this.sdk.Label(labelText))
    }

    const infoWindow = this.buildInfoWindow(options)

    const clickHandler = (): void => {
      if (this.infoWindow) {
        map.openInfoWindow(this.infoWindow, marker.getPosition())
        this.isPopupOpen = true
      }

      this.emitClick()
    }
    const dragEndHandler = (): void => {
      const current = marker.getPosition()
      this.emitDragEnd(
        this.loader.fromProviderCoordinates({ latitude: current.lat, longitude: current.lng })
      )
    }

    marker.addEventListener('click', clickHandler)
    marker.addEventListener('dragend', dragEndHandler)
    map.addOverlay(marker)

    this.infoWindow = infoWindow
    this.clickHandler = clickHandler
    this.dragEndHandler = dragEndHandler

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

    if (this.isPopupOpen) {
      this.map.closeInfoWindow()
      this.isPopupOpen = false
    }

    this.infoWindow = undefined
    this.map.removeOverlay(marker)
  }

  /** Closes active info window / Закрывает окно информации */
  protected hideMarkerPopup(): void {
    this.isPopupOpen = false
    this.map.closeInfoWindow()
  }

  /** Opens marker info window / Открывает окно информации */
  protected showMarkerPopup(marker: BaiduMarkerInstance): void {
    if (this.infoWindow) {
      this.map.openInfoWindow(this.infoWindow, marker.getPosition())
      this.isPopupOpen = true
    }
  }

  /** Builds an XSS-safe DOM InfoWindow without HTML string options / Создаёт безопасное DOM-окно информации без HTML-строк */
  private buildInfoWindow(options: MapMarkerOptions): BaiduInfoWindowInstance | undefined {
    if (!options.description || !isDomRuntime()) {
      return undefined
    }

    const content = document.createElement('div')

    if (options.title) {
      const titleElement = document.createElement('strong')
      titleElement.style.display = 'block'
      titleElement.textContent = options.title
      content.appendChild(titleElement)
    }

    const descriptionElement = document.createElement('div')
    descriptionElement.textContent = options.description
    content.appendChild(descriptionElement)

    return new this.sdk.InfoWindow(content)
  }
}
