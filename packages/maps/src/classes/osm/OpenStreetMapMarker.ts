import { isDomRuntime } from '@dxtmisha/functional-basic'

import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapCoordinates, MapMarkerIcon, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  OpenStreetMapInstance,
  OpenStreetMapMarkerInstance,
  OpenStreetMapSdk
} from '../../types/openStreetMapTypes'

/** Default width and height in pixels for custom image icons / Размер пользовательской иконки по умолчанию */
const DEFAULT_ICON_SIZE = 32

/** Default diameter in pixels for badge markers / Диаметр значка метки по умолчанию */
const DEFAULT_BADGE_SIZE = 24

/** Default anchor offset in pixels for badge markers / Смещение якоря значка метки по умолчанию */
const DEFAULT_BADGE_ANCHOR = DEFAULT_BADGE_SIZE / 2

/** Default accent color for badge markers / Цвет значка метки по умолчанию */
const DEFAULT_MARKER_COLOR = '#2563eb'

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

  /**
   * Updates draggable state on the Leaflet marker.
   *
   * Обновляет состояние перетаскивания метки Leaflet.
   * @param marker native Leaflet marker / нативная метка Leaflet
   * @param draggable whether dragging is enabled / разрешено ли перетаскивание
   */
  protected updateDraggable(marker: OpenStreetMapMarkerInstance, draggable: boolean): void {
    if (draggable) {
      marker.dragging?.enable()
    } else {
      marker.dragging?.disable()
    }
  }

  /**
   * Moves the Leaflet marker to new coordinates.
   *
   * Перемещает метку Leaflet в новые координаты.
   * @param marker native Leaflet marker / нативная метка Leaflet
   * @param position target coordinates / целевые координаты
   */
  protected updateMarker(marker: OpenStreetMapMarkerInstance, position: MapCoordinates): void {
    marker.setLatLng([position.latitude, position.longitude])
  }

  /**
   * Creates a Leaflet marker with XSS-safe DOM badge and popup.
   *
   * Создаёт метку Leaflet с безопасными DOM-значком и всплывающим окном.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param position initial marker coordinates / начальные координаты метки
   * @param options marker configuration / параметры метки
   * @returns created Leaflet marker / созданная метка Leaflet
   */
  protected async createMarker(
    map: OpenStreetMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<OpenStreetMapMarkerInstance | undefined> {
    const markerOptions: Record<string, unknown> = {
      draggable: Boolean(options.draggable),
      bubblingMouseEvents: false,
      ...(options.title !== undefined && {
        title: options.title,
        alt: options.title
      }),
      ...(options.zIndex !== undefined && Number.isFinite(options.zIndex) && {
        zIndexOffset: options.zIndex
      })
    }

    const label = options.label?.trim()
    const color = options.color?.trim()

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      markerOptions.icon = this.createCustomIcon(options.icon)
    } else if ((label || color) && isDomRuntime()) {
      markerOptions.icon = this.createBadgeIcon(label, color)
    }

    const marker = this.sdk.marker([position.latitude, position.longitude], markerOptions).addTo(map)
    const description = options.description?.trim()

    if (description && isDomRuntime()) {
      const content = document.createElement('div')
      content.textContent = description
      marker.bindPopup(content)
    }

    this.clickHandler = (): void => {
      this.emitClick()
    }
    this.dragEndHandler = (): void => {
      const coordinates = marker.getLatLng()
      const nextPosition: MapCoordinates = {
        latitude: coordinates.lat,
        longitude: coordinates.lng
      }

      if (isValidCoordinates(nextPosition)) {
        this.emitDragEnd(nextPosition)
      }
    }

    marker.on('click', this.clickHandler)
    marker.on('dragend', this.dragEndHandler)

    return marker
  }

  /**
   * Destroys the Leaflet marker, closes its popup, and detaches event listeners.
   *
   * Удаляет метку Leaflet, закрывает всплывающее окно и отписывает слушатели.
   * @param marker native Leaflet marker / нативная метка Leaflet
   */
  protected destroyMarker(marker: OpenStreetMapMarkerInstance): void {
    if (this.clickHandler) {
      marker.off('click', this.clickHandler)
      this.clickHandler = undefined
    }

    if (this.dragEndHandler) {
      marker.off('dragend', this.dragEndHandler)
      this.dragEndHandler = undefined
    }

    marker.closePopup()
    marker.remove()
  }

  /**
   * Closes the Leaflet popup attached to the marker.
   *
   * Закрывает всплывающее окно метки Leaflet.
   * @param marker native Leaflet marker / нативная метка Leaflet
   */
  protected hideMarkerPopup(marker: OpenStreetMapMarkerInstance): void {
    marker.closePopup()
  }

  /**
   * Opens the Leaflet popup attached to the marker.
   *
   * Открывает всплывающее окно метки Leaflet.
   * @param marker native Leaflet marker / нативная метка Leaflet
   */
  protected showMarkerPopup(marker: OpenStreetMapMarkerInstance): void {
    marker.openPopup()
  }

  /**
   * Creates an XSS-safe DOM badge icon via `L.divIcon` using `textContent`.
   *
   * Создаёт безопасную DOM-иконку значка через `L.divIcon` с использованием `textContent`.
   * @param label optional badge text / необязательный текст значка
   * @param color optional background color / необязательный цвет фона
   * @returns Leaflet divIcon instance / экземпляр divIcon Leaflet
   */
  private createBadgeIcon(label?: string, color?: string): unknown {
    const badge = document.createElement('div')
    badge.textContent = label ?? ''
    badge.style.width = label ? 'auto' : `${DEFAULT_BADGE_SIZE}px`
    badge.style.height = `${DEFAULT_BADGE_SIZE}px`
    badge.style.padding = label ? '0 8px' : '0'
    badge.style.whiteSpace = 'nowrap'
    badge.style.borderRadius = '999px'
    badge.style.display = 'inline-flex'
    badge.style.alignItems = 'center'
    badge.style.justifyContent = 'center'
    badge.style.fontSize = '12px'
    badge.style.fontWeight = '600'
    badge.style.color = '#ffffff'
    badge.style.backgroundColor = DEFAULT_MARKER_COLOR

    if (color) {
      badge.style.backgroundColor = color
    }

    badge.style.border = '2px solid #ffffff'
    badge.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.25)'

    return this.sdk.divIcon({
      html: badge,
      className: 'dxt-maps-osm-marker',
      iconSize: label ? null : [DEFAULT_BADGE_SIZE, DEFAULT_BADGE_SIZE],
      iconAnchor: [DEFAULT_BADGE_ANCHOR, DEFAULT_BADGE_ANCHOR]
    })
  }

  /**
   * Creates a validated custom image icon via `L.icon`.
   *
   * Создаёт проверенную пользовательскую иконку изображения через `L.icon`.
   * @param icon custom icon configuration / параметры пользовательской иконки
   * @returns Leaflet icon instance / экземпляр icon Leaflet
   */
  private createCustomIcon(icon: MapMarkerIcon): unknown {
    const width = icon.width !== undefined && Number.isFinite(icon.width) && icon.width > 0
      ? icon.width
      : DEFAULT_ICON_SIZE
    const height = icon.height !== undefined && Number.isFinite(icon.height) && icon.height > 0
      ? icon.height
      : DEFAULT_ICON_SIZE
    const anchorX = icon.anchorX !== undefined && Number.isFinite(icon.anchorX)
      ? icon.anchorX
      : width / 2
    const anchorY = icon.anchorY !== undefined && Number.isFinite(icon.anchorY)
      ? icon.anchorY
      : height

    return this.sdk.icon({
      iconUrl: icon.url.trim(),
      iconSize: [width, height],
      iconAnchor: [anchorX, anchorY]
    })
  }
}
