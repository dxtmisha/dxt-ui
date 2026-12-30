import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  OpenStreetMapInstance,
  OpenStreetMapMarkerInstance,
  OpenStreetMapSdk
} from '../../types/openStreetMapTypes'

/**
 * Marker implementation for OpenStreetMap (Leaflet).
 *
 * Реализация метки для OpenStreetMap (Leaflet).
 */
export class OpenStreetMapMarker extends MapMarkerAbstract<
  OpenStreetMapInstance,
  OpenStreetMapMarkerInstance
> {
  /** Stored click handler / Сохранённый обработчик клика */
  private clickHandler?: () => void

  /** Stored dragend handler / Сохранённый обработчик окончания перетаскивания */
  private dragEndHandler?: () => void

  /**
   * Constructor
   * @param sdk Leaflet SDK / SDK Leaflet
   * @param id marker identifier / идентификатор метки
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly sdk: OpenStreetMapSdk,
    id: string,
    map: OpenStreetMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ) {
    super(id, map, position, options)
  }

  /** Updates draggable state / Обновляет перетаскиваемость */
  protected updateDraggable(marker: OpenStreetMapMarkerInstance, draggable: boolean): void {
    if (draggable) {
      marker.dragging?.enable()
    } else {
      marker.dragging?.disable()
    }
  }

  /** Moves the Leaflet marker / Перемещает метку Leaflet */
  protected updateMarker(marker: OpenStreetMapMarkerInstance, position: MapCoordinates): void {
    marker.setLatLng([position.latitude, position.longitude])
  }

  /** Creates a Leaflet marker with safe DOM popup / Создаёт метку Leaflet с безопасным popup */
  protected async createMarker(
    map: OpenStreetMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<OpenStreetMapMarkerInstance | undefined> {
    const markerOptions: Record<string, unknown> = {
      title: options.title,
      draggable: Boolean(options.draggable),
      ...(options.zIndex !== undefined && { zIndexOffset: options.zIndex })
    }

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      const width = options.icon.width ?? 32
      const height = options.icon.height ?? 32
      markerOptions.icon = this.sdk.icon({
        iconUrl: options.icon.url,
        iconSize: [width, height],
        iconAnchor: [options.icon.anchorX ?? width / 2, options.icon.anchorY ?? height]
      })
    } else if (options.label || options.color) {
      const badge = document.createElement('div')
      badge.textContent = options.label ?? ''
      badge.style.width = options.label ? 'auto' : '24px'
      badge.style.height = '24px'
      badge.style.padding = options.label ? '0 8px' : '0'
      badge.style.borderRadius = '999px'
      badge.style.display = 'inline-flex'
      badge.style.alignItems = 'center'
      badge.style.justifyContent = 'center'
      badge.style.fontSize = '12px'
      badge.style.fontWeight = '600'
      badge.style.color = '#ffffff'
      badge.style.backgroundColor = options.color ?? '#2563eb'
      badge.style.border = '2px solid #ffffff'
      badge.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.25)'
      markerOptions.icon = this.sdk.divIcon({
        html: badge,
        className: 'dxt-maps-osm-marker',
        iconAnchor: [12, 12]
      })
    }

    const marker = this.sdk.marker([position.latitude, position.longitude], markerOptions).addTo(map)

    if (options.description) {
      const content = document.createElement('div')
      content.textContent = options.description
      marker.bindPopup(content)
    }

    this.clickHandler = (): void => this.emitClick()
    this.dragEndHandler = (): void => {
      const coordinates = marker.getLatLng()
      this.emitDragEnd({ latitude: coordinates.lat, longitude: coordinates.lng })
    }

    marker.on('click', this.clickHandler)
    marker.on('dragend', this.dragEndHandler)

    return marker
  }

  /** Destroys Leaflet marker and listeners / Удаляет метку и слушатели */
  protected destroyMarker(marker: OpenStreetMapMarkerInstance): void {
    if (this.clickHandler) {
      marker.off('click', this.clickHandler)
      this.clickHandler = undefined
    }

    if (this.dragEndHandler) {
      marker.off('dragend', this.dragEndHandler)
      this.dragEndHandler = undefined
    }

    marker.remove()
  }

  /** Closes the Leaflet popup / Закрывает всплывающее окно */
  protected hideMarkerPopup(marker: OpenStreetMapMarkerInstance): void {
    marker.closePopup()
  }

  /** Opens the Leaflet popup / Открывает всплывающее окно */
  protected showMarkerPopup(marker: OpenStreetMapMarkerInstance): void {
    marker.openPopup()
  }
}
