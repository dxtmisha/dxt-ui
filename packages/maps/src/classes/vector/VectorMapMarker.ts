import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  VectorMapInstance,
  VectorMapMarkerInstance,
  VectorMapPopupInstance,
  VectorMapSdk
} from '../../types/vectorMapTypes'

/**
 * Marker implementation shared by Vector GL map providers (Mapbox GL, Goong JS, Vietmap GL).
 *
 * Реализация метки, общая для Vector GL провайдеров (Mapbox GL, Goong JS, Vietmap GL).
 */
export class VectorMapMarker extends MapMarkerAbstract<VectorMapInstance, VectorMapMarkerInstance> {
  /** Native popup instance / Нативное всплывающее окно */
  private popup?: VectorMapPopupInstance

  /** Stored click handler for cleanup / Сохранённый обработчик клика */
  private clickHandler?: (event: MouseEvent) => void

  /** Stored dragend handler for cleanup / Сохранённый обработчик завершения перетаскивания */
  private dragEndHandler?: () => void

  /**
   * Constructor
   * @param sdk provider Vector GL SDK / SDK провайдера
   * @param id marker identifier / идентификатор метки
   * @param map provider map instance / экземпляр карты
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly sdk: VectorMapSdk,
    id: string,
    map: VectorMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ) {
    super(id, map, position, options)
  }

  /**
   * Updates draggable state on the Vector GL marker.
   *
   * Обновляет флаг перетаскивания метки Vector GL.
   */
  protected updateDraggable(marker: VectorMapMarkerInstance, draggable: boolean): void {
    marker.setDraggable(draggable)
  }

  /**
   * Moves the Vector GL marker.
   *
   * Перемещает метку Vector GL.
   */
  protected updateMarker(marker: VectorMapMarkerInstance, position: MapCoordinates): void {
    marker.setLngLat([position.longitude, position.latitude])
  }

  /**
   * Creates a Vector GL marker with optional custom icon, label, title and safe DOM popup.
   *
   * Создаёт метку Vector GL с поддержкой пользовательской иконки, подписи, заголовка и безопасного popup.
   */
  protected async createMarker(
    map: VectorMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<VectorMapMarkerInstance | undefined> {
    const markerOptions: Record<string, unknown> = {
      draggable: Boolean(options.draggable)
    }

    if (options.color) {
      markerOptions.color = options.color
    }

    const customElement = this.buildMarkerElement(options)

    if (customElement) {
      markerOptions.element = customElement
    }

    if (options.icon && (options.icon.anchorX !== undefined || options.icon.anchorY !== undefined)) {
      const width = options.icon.width ?? 0
      const height = options.icon.height ?? 0
      const offsetX = options.icon.anchorX !== undefined ? width / 2 - options.icon.anchorX : 0
      const offsetY = options.icon.anchorY !== undefined ? height / 2 - options.icon.anchorY : 0
      markerOptions.offset = [offsetX, offsetY]
    }

    const marker = new this.sdk.Marker(markerOptions)
      .setLngLat([position.longitude, position.latitude])
      .addTo(map)

    const markerElement = marker.getElement()

    if (options.title) {
      markerElement.title = options.title
      markerElement.setAttribute('aria-label', options.title)
    }

    if (options.zIndex !== undefined) {
      markerElement.style.zIndex = String(options.zIndex)
    }

    if (options.description || options.onClick) {
      markerElement.style.cursor = 'pointer'
    }

    if (options.description) {
      const popupContent = document.createElement('div')
      popupContent.textContent = options.description
      this.popup = new this.sdk.Popup({ offset: 24 }).setDOMContent(popupContent)
      marker.setPopup(this.popup)
    }

    this.clickHandler = (event: MouseEvent): void => {
      event.stopPropagation()
      this.emitClick()
    }
    this.dragEndHandler = (): void => {
      const coordinates = marker.getLngLat()
      this.emitDragEnd({ latitude: coordinates.lat, longitude: coordinates.lng })
    }

    markerElement.addEventListener('click', this.clickHandler)
    marker.on('dragend', this.dragEndHandler)

    return marker
  }

  /**
   * Removes listeners, popup and marker from the map.
   *
   * Удаляет слушатели, всплывающее окно и метку с карты.
   */
  protected destroyMarker(marker: VectorMapMarkerInstance): void {
    const markerElement = marker.getElement()

    if (this.clickHandler) {
      markerElement.removeEventListener('click', this.clickHandler)
      this.clickHandler = undefined
    }

    if (this.dragEndHandler) {
      marker.off?.('dragend', this.dragEndHandler)
      this.dragEndHandler = undefined
    }

    this.popup?.remove()
    this.popup = undefined
    marker.remove()
  }

  /** Closes the marker popup / Закрывает всплывающее окно метки */
  protected hideMarkerPopup(marker: VectorMapMarkerInstance): void {
    if (this.popup?.isOpen?.()) {
      marker.togglePopup()
    } else {
      this.popup?.remove()
    }
  }

  /** Opens the marker popup / Открывает всплывающее окно метки */
  protected showMarkerPopup(marker: VectorMapMarkerInstance): void {
    if (this.popup && !this.popup.isOpen?.()) {
      marker.togglePopup()
    }
  }

  /**
   * Builds a custom DOM element when an icon URL or text label is provided.
   *
   * Создаёт пользовательский DOM-элемент при заданной иконке или текстовой подписи.
   */
  private buildMarkerElement(options: MapMarkerOptions): HTMLElement | undefined {
    if (options.icon && isSafeMapUrl(options.icon.url)) {
      const wrapper = document.createElement('div')
      wrapper.style.display = 'inline-flex'
      wrapper.style.alignItems = 'center'
      wrapper.style.justifyContent = 'center'

      const image = document.createElement('img')
      image.src = options.icon.url
      image.alt = options.title ?? ''
      image.style.display = 'block'

      if (options.icon.width !== undefined) {
        image.width = options.icon.width
      }

      if (options.icon.height !== undefined) {
        image.height = options.icon.height
      }

      wrapper.appendChild(image)
      return wrapper
    }

    if (options.label) {
      const badge = document.createElement('div')
      badge.textContent = options.label
      badge.style.padding = '4px 8px'
      badge.style.borderRadius = '999px'
      badge.style.fontSize = '12px'
      badge.style.fontWeight = '600'
      badge.style.color = '#ffffff'
      badge.style.backgroundColor = options.color ?? '#2563eb'
      badge.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.25)'
      badge.style.cursor = 'pointer'
      return badge
    }

    return undefined
  }
}
