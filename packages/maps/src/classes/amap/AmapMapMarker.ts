import { isDomRuntime } from '@dxtmisha/functional-basic'

import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { AmapMapLoader } from './AmapMapLoader'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'
import type {
  AmapInfoWindowInstance,
  AmapMapInstance,
  AmapMarkerInstance,
  AmapSdk
} from '../../types/amapTypes'

/** Default icon dimension in pixels / Размер иконки метки по умолчанию в пикселях */
const DEFAULT_ICON_SIZE = 32

/**
 * Marker implementation for AMap (Gaode) JS API 2.0.
 *
 * Реализация метки для AMap (Gaode) JS API 2.0.
 */
export class AmapMapMarker extends MapMarkerAbstract<AmapMapInstance, AmapMarkerInstance> {
  /** Native info window instance / Нативное окно информации */
  private infoWindow?: AmapInfoWindowInstance

  /** Stored click handler / Сохранённый обработчик клика */
  private clickHandler?: () => void

  /** Stored dragend handler / Сохранённый обработчик окончания перетаскивания */
  private dragEndHandler?: () => void

  /**
   * Constructor
   * @param loader AMap loader / загрузчик AMap
   * @param sdk AMap SDK / SDK AMap
   * @param id marker identifier / идентификатор метки
   * @param map AMap instance / экземпляр карты AMap
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   */
  constructor(
    protected readonly loader: AmapMapLoader,
    protected readonly sdk: AmapSdk,
    id: string,
    map: AmapMapInstance,
    position: MapCoordinates,
    options?: MapMarkerOptions
  ) {
    super(id, map, position, options)
  }

  /** Updates draggable state / Обновляет перетаскиваемость */
  protected updateDraggable(marker: AmapMarkerInstance, draggable: boolean): void {
    marker.setDraggable(draggable)
  }

  /** Moves the AMap marker / Перемещает метку AMap */
  protected updateMarker(marker: AmapMarkerInstance, position: MapCoordinates): void {
    const providerPosition = this.loader.toProviderCoordinates(position)
    marker.setPosition([providerPosition.longitude, providerPosition.latitude])
  }

  /** Creates an AMap marker with safe DOM content and info window / Создаёт метку AMap */
  protected async createMarker(
    map: AmapMapInstance,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<AmapMarkerInstance | undefined> {
    const providerPosition = this.loader.toProviderCoordinates(position)
    const content = this.buildMarkerContent(options)
    const markerOptions: Record<string, unknown> = {
      position: [providerPosition.longitude, providerPosition.latitude],
      draggable: Boolean(options.draggable),
      ...(options.title !== undefined && { title: options.title }),
      ...(options.zIndex !== undefined && Number.isFinite(options.zIndex) && { zIndex: options.zIndex }),
      ...(content !== undefined && { content })
    }

    const marker = new this.sdk.Marker(markerOptions)
    let infoWindow: AmapInfoWindowInstance | undefined

    if (options.description && isDomRuntime()) {
      const popupContent = document.createElement('div')
      popupContent.textContent = options.description
      infoWindow = new this.sdk.InfoWindow({ content: popupContent })
    }

    const clickHandler = (): void => {
      if (this.infoWindow) {
        const current = this.loader.toProviderCoordinates(this.position)
        this.infoWindow.open(map, [current.longitude, current.latitude])
      }

      this.emitClick()
    }
    const dragEndHandler = (): void => {
      const current = marker.getPosition()
      this.emitDragEnd(
        this.loader.fromProviderCoordinates({ latitude: current.getLat(), longitude: current.getLng() })
      )
    }

    marker.on('click', clickHandler)
    marker.on('dragend', dragEndHandler)
    marker.setMap(map)

    this.infoWindow = infoWindow
    this.clickHandler = clickHandler
    this.dragEndHandler = dragEndHandler

    return marker
  }

  /** Destroys the marker, info window and listeners / Удаляет метку, окно и слушатели */
  protected destroyMarker(marker: AmapMarkerInstance): void {
    if (this.clickHandler) {
      marker.off('click', this.clickHandler)
      this.clickHandler = undefined
    }

    if (this.dragEndHandler) {
      marker.off('dragend', this.dragEndHandler)
      this.dragEndHandler = undefined
    }

    this.infoWindow?.close()
    this.infoWindow = undefined
    marker.setMap(null)
  }

  /** Closes the info window / Закрывает окно информации */
  protected hideMarkerPopup(): void {
    this.infoWindow?.close()
  }

  /** Opens the info window / Открывает окно информации */
  protected showMarkerPopup(): void {
    if (this.infoWindow) {
      const current = this.loader.toProviderCoordinates(this.position)
      this.infoWindow.open(this.map, [current.longitude, current.latitude])
    }
  }

  /** Builds a safe custom DOM element for an icon or text badge / Создаёт безопасный DOM-элемент для иконки или подписи */
  private buildMarkerContent(options: MapMarkerOptions): HTMLElement | undefined {
    if (!isDomRuntime()) {
      return undefined
    }

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      const image = document.createElement('img')
      const width = options.icon.width
      const height = options.icon.height
      image.src = options.icon.url.trim()
      image.alt = options.title ?? ''
      image.width = width !== undefined && Number.isFinite(width) && width > 0 ? width : DEFAULT_ICON_SIZE
      image.height = height !== undefined && Number.isFinite(height) && height > 0 ? height : DEFAULT_ICON_SIZE
      image.style.display = 'block'

      if (options.title) {
        image.title = options.title
      }

      if (options.description || options.onClick) {
        image.style.cursor = 'pointer'
      }

      return image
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

      if (options.title) {
        badge.title = options.title
        badge.setAttribute('aria-label', options.title)
      }

      if (options.description || options.onClick) {
        badge.style.cursor = 'pointer'
      }

      return badge
    }

    return undefined
  }
}
