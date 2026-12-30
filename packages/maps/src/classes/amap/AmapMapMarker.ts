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
    const markerOptions: Record<string, unknown> = {
      position: [providerPosition.longitude, providerPosition.latitude],
      title: options.title,
      draggable: Boolean(options.draggable),
      ...(options.zIndex !== undefined && { zIndex: options.zIndex })
    }

    if (options.icon && isSafeMapUrl(options.icon.url)) {
      const image = document.createElement('img')
      image.src = options.icon.url
      image.alt = options.title ?? ''
      image.width = options.icon.width ?? 32
      image.height = options.icon.height ?? 32
      image.style.display = 'block'
      markerOptions.content = image
    } else if (options.label) {
      const badge = document.createElement('div')
      badge.textContent = options.label
      badge.style.padding = '4px 8px'
      badge.style.borderRadius = '999px'
      badge.style.fontSize = '12px'
      badge.style.fontWeight = '600'
      badge.style.color = '#ffffff'
      badge.style.backgroundColor = options.color ?? '#2563eb'
      badge.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.25)'
      markerOptions.content = badge
    }

    const marker = new this.sdk.Marker(markerOptions)
    marker.setMap(map)

    if (options.description) {
      const content = document.createElement('div')
      content.textContent = options.description
      this.infoWindow = new this.sdk.InfoWindow({ content })
    }

    this.clickHandler = (): void => {
      if (this.infoWindow) {
        const current = this.loader.toProviderCoordinates(this.position)
        this.infoWindow.open(map, [current.longitude, current.latitude])
      }

      this.emitClick()
    }
    this.dragEndHandler = (): void => {
      const current = marker.getPosition()
      this.emitDragEnd(
        this.loader.fromProviderCoordinates({ latitude: current.getLat(), longitude: current.getLng() })
      )
    }

    marker.on('click', this.clickHandler)
    marker.on('dragend', this.dragEndHandler)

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
}
