/// <reference types="google.maps" />

import { ErrorCenter, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapMarkerAbstract } from '../abstract/MapMarkerAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import type { GoogleMapLoader } from './GoogleMapLoader'
import type { MapCoordinates, MapMarkerOptions } from '../../types/mapsTypes'

/**
 * Marker for Google Maps using `AdvancedMarkerElement`.
 * Displays a safe DOM `InfoWindow` when `description` is provided.
 *
 * Метка Google Maps на базе `AdvancedMarkerElement`.
 * При наличии `description` открывает безопасное информационное окно `InfoWindow`.
 */
export class GoogleMapMarker extends MapMarkerAbstract<
  google.maps.Map,
  google.maps.marker.AdvancedMarkerElement
> {
  /** Info window displaying the marker description / Информационное окно с описанием */
  private infoWindow?: google.maps.InfoWindow

  /** Native click handler / Нативный обработчик клика */
  private clickListener?: () => void

  /** Native dragend listener / Нативный обработчик окончания перетаскивания */
  private dragEndListener?: google.maps.MapsEventListener

  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param id marker identifier / идентификатор метки
   * @param map Google map instance / экземпляр карты Google
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapLoader,
    id: string,
    map: google.maps.Map,
    position: MapCoordinates,
    options?: MapMarkerOptions,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
    super(id, map, position, options)
  }

  /** Updates draggable state on the advanced marker / Обновляет перетаскиваемость метки */
  protected updateDraggable(
    marker: google.maps.marker.AdvancedMarkerElement,
    draggable: boolean
  ): void {
    marker.gmpDraggable = draggable
  }

  /** Moves the Google marker / Перемещает метку Google */
  protected updateMarker(
    marker: google.maps.marker.AdvancedMarkerElement,
    position: MapCoordinates
  ): void {
    marker.position = { lat: position.latitude, lng: position.longitude }
  }

  /** Creates a Google advanced marker / Создаёт расширенную метку Google */
  protected async createMarker(
    map: google.maps.Map,
    position: MapCoordinates,
    options: MapMarkerOptions
  ): Promise<google.maps.marker.AdvancedMarkerElement | undefined> {
    try {
      const { AdvancedMarkerElement, PinElement } = await this.loader.importLibrary('marker')
      const content = this.buildContent(options, PinElement)

      const marker = new AdvancedMarkerElement({
        map,
        position: { lat: position.latitude, lng: position.longitude },
        title: options.title,
        gmpDraggable: Boolean(options.draggable),
        gmpClickable: true,
        zIndex: options.zIndex,
        ...(content && { content })
      })

      if (options.description) {
        await this.attachInfoWindow(options.description)
      }

      this.clickListener = (): void => {
        if (this.infoWindow) {
          this.infoWindow.open({ map, anchor: marker })
        }

        this.emitClick()
      }

      marker.addEventListener('gmp-click', this.clickListener)
      this.dragEndListener = marker.addListener('dragend', () => {
        const nextPosition = marker.position

        if (nextPosition) {
          this.emitDragEnd({ latitude: nextPosition.lat, longitude: nextPosition.lng })
        }
      })

      return marker
    } catch (error) {
      this.errorCenter.on({ group: 'maps', code: 'marker', details: error })
    }

    return undefined
  }

  /** Removes listeners, info window and marker / Удаляет слушатели, окно и метку */
  protected destroyMarker(marker: google.maps.marker.AdvancedMarkerElement): void {
    if (this.clickListener) {
      marker.removeEventListener('gmp-click', this.clickListener)
      this.clickListener = undefined
    }

    this.dragEndListener?.remove()
    this.dragEndListener = undefined

    this.infoWindow?.close()
    this.infoWindow = undefined
    marker.map = null
  }

  /** Closes the Google info window / Закрывает окно информации Google */
  protected hideMarkerPopup(): void {
    this.infoWindow?.close()
  }

  /** Opens the Google info window / Открывает окно информации Google */
  protected showMarkerPopup(marker: google.maps.marker.AdvancedMarkerElement): void {
    this.infoWindow?.open({ map: this.map, anchor: marker })
  }

  /** Creates a safe text-only InfoWindow / Создаёт безопасное текстовое InfoWindow */
  private async attachInfoWindow(description: string): Promise<void> {
    const { InfoWindow } = await this.loader.importLibrary('maps')
    const content = document.createElement('div')
    content.textContent = description
    this.infoWindow = new InfoWindow({ content })
  }

  /** Builds custom marker DOM content when icon, label or color is configured / Создаёт контент метки */
  private buildContent(
    options: MapMarkerOptions,
    PinElement?: typeof google.maps.marker.PinElement
  ): HTMLElement | undefined {
    if (options.icon && isSafeMapUrl(options.icon.url)) {
      const image = document.createElement('img')
      image.src = options.icon.url
      image.alt = options.title ?? ''

      if (options.icon.width !== undefined) {
        image.width = options.icon.width
      }

      if (options.icon.height !== undefined) {
        image.height = options.icon.height
      }

      return image
    }

    if ((options.color || options.label) && PinElement) {
      const pin = new PinElement({
        ...(options.color && { background: options.color }),
        ...(options.label && { glyphText: options.label })
      })
      return pin.element
    }

    return undefined
  }
}
