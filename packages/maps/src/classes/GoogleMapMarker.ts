/// <reference types="google.maps" />

import { ErrorCenter, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { MapMarkerAbstract } from './MapMarkerAbstract'

import type { GoogleMapsLoader } from './GoogleMapsLoader'
import type { MapMarkerOptions, MapsCoordinates } from '../types/mapsTypes'

/**
 * Marker of Google Maps. A marker with a description opens an information window on click.
 *
 * Метка Google Maps. Метка с описанием открывает по клику информационное окно.
 */
export class GoogleMapMarker extends MapMarkerAbstract<google.maps.Map, google.maps.marker.AdvancedMarkerElement> {
  /** Information window with the description / Информационное окно с описанием */
  private infoWindow?: google.maps.InfoWindow

  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param map map of Google / карта Google
   * @param position initial position / начальная позиция
   * @param options marker options / параметры метки
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapsLoader,
    map: google.maps.Map,
    position: MapsCoordinates,
    options?: MapMarkerOptions,
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
    super(map, position, options)
  }

  /**
   * Moves the marker of Google.
   *
   * Перемещает метку Google.
   * @param marker marker of Google / метка Google
   * @param position new position / новая позиция
   */
  protected updateMarker(
    marker: google.maps.marker.AdvancedMarkerElement,
    position: MapsCoordinates
  ): void {
    marker.position = { lat: position.latitude, lng: position.longitude }
  }

  /**
   * Creates an advanced marker of Google.
   *
   * Создаёт расширенную метку Google.
   * @param map map of Google / карта Google
   * @param position position / позиция
   * @param options marker options / параметры метки
   * @returns marker, if it can be created / метка, если её удалось создать
   */
  protected async createMarker(
    map: google.maps.Map,
    position: MapsCoordinates,
    options: MapMarkerOptions
  ): Promise<google.maps.marker.AdvancedMarkerElement | undefined> {
    try {
      const { AdvancedMarkerElement } = await this.loader.importLibrary('marker')
      const marker = new AdvancedMarkerElement({
        map,
        position: { lat: position.latitude, lng: position.longitude },
        title: options.title,
        gmpClickable: Boolean(options.description)
      })

      if (options.description) {
        await this.addDescription(map, marker, options.description)
      }

      return marker
    } catch (error) {
      this.errorCenter.on({ group: 'maps', code: 'marker', details: error })
    }

    return undefined
  }

  /**
   * Closes the information window and removes the marker from the map.
   *
   * Закрывает информационное окно и убирает метку с карты.
   * @param marker marker of Google / метка Google
   */
  protected destroyMarker(marker: google.maps.marker.AdvancedMarkerElement): void {
    this.infoWindow?.close()
    this.infoWindow = undefined
    marker.map = null
  }

  /**
   * Opens the description on a click on the marker. The description is shown as text, not as HTML.
   *
   * Открывает описание по клику на метку. Описание выводится как текст, а не как HTML.
   * @param map map of Google / карта Google
   * @param marker marker of Google / метка Google
   * @param description description of the marker / описание метки
   */
  private async addDescription(
    map: google.maps.Map,
    marker: google.maps.marker.AdvancedMarkerElement,
    description: string
  ): Promise<void> {
    const { InfoWindow } = await this.loader.importLibrary('maps')
    const content = document.createElement('div')
    content.textContent = description

    const infoWindow = new InfoWindow({ content })
    this.infoWindow = infoWindow

    marker.addEventListener('gmp-click', () => infoWindow.open({ map, anchor: marker }))
  }
}
