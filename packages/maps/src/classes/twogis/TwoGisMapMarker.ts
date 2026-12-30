import { isDomRuntime } from '@dxtmisha/functional-basic'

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

  /** Active DOM popup rendered via `HtmlMarker` / Активное всплывающее окно через `HtmlMarker` */
  private popupMarker?: TwoGisMarkerInstance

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

  /** Moves the 2GIS marker and its active popup / Перемещает метку 2GIS и её всплывающее окно */
  protected updateMarker(marker: TwoGisMarkerInstance, position: MapCoordinates): void {
    const coordinates: readonly [number, number] = [position.longitude, position.latitude]
    marker.setCoordinates(coordinates)
    this.popupMarker?.setCoordinates(coordinates)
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
      ...(options.zIndex !== undefined && Number.isFinite(options.zIndex) && { zIndex: options.zIndex })
    }

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      markerOptions.icon = options.icon.url

      if (
        options.icon.width !== undefined
        && options.icon.height !== undefined
        && Number.isFinite(options.icon.width)
        && Number.isFinite(options.icon.height)
        && options.icon.width > 0
        && options.icon.height > 0
      ) {
        markerOptions.size = [options.icon.width, options.icon.height]
      }

      if (
        options.icon.anchorX !== undefined
        && options.icon.anchorY !== undefined
        && Number.isFinite(options.icon.anchorX)
        && Number.isFinite(options.icon.anchorY)
      ) {
        markerOptions.anchor = [options.icon.anchorX, options.icon.anchorY]
      }
    }

    const marker = new this.sdk.Marker(map, markerOptions)
    const clickHandler = (): void => {
      if (this.options.description && this.sdk.HtmlMarker) {
        if (this.popupMarker) {
          this.hideMarkerPopup()
        } else {
          this.showMarkerPopup()
        }
      }

      this.emitClick()
    }

    marker.on('click', clickHandler)
    this.clickHandler = clickHandler

    return marker
  }

  /** Destroys the 2GIS marker, active popup and listeners / Удаляет метку 2GIS, всплывающее окно и слушатели */
  protected destroyMarker(marker: TwoGisMarkerInstance): void {
    this.hideMarkerPopup()

    if (this.clickHandler) {
      marker.off?.('click', this.clickHandler)
      this.clickHandler = undefined
    }

    marker.destroy()
  }

  /** Closes the marker popup / Закрывает всплывающее окно метки */
  protected hideMarkerPopup(): void {
    if (this.popupMarker) {
      this.popupMarker.destroy()
      this.popupMarker = undefined
    }
  }

  /** Opens a safe DOM popup via `HtmlMarker` when description is configured / Открывает безопасное всплывающее окно */
  protected showMarkerPopup(): void {
    if (
      this.popupMarker
      || !this.options.description
      || !this.sdk.HtmlMarker
      || !isDomRuntime()
    ) {
      return
    }

    const container = document.createElement('div')
    container.style.padding = '6px 10px'
    container.style.borderRadius = '6px'
    container.style.backgroundColor = '#ffffff'
    container.style.color = '#111827'
    container.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.18)'
    container.style.fontSize = '13px'
    container.style.whiteSpace = 'nowrap'
    container.style.transform = 'translate(-50%, calc(-100% - 12px))'

    if (this.options.title) {
      const titleElement = document.createElement('div')
      titleElement.textContent = this.options.title
      titleElement.style.fontWeight = '600'
      titleElement.style.marginBottom = '2px'
      container.appendChild(titleElement)
    }

    const descriptionElement = document.createElement('div')
    descriptionElement.textContent = this.options.description
    container.appendChild(descriptionElement)

    this.popupMarker = new this.sdk.HtmlMarker(this.map, {
      coordinates: [this.position.longitude, this.position.latitude],
      html: container,
      interactive: false
    })
  }
}
