/// <reference types="google.maps" />

import { PlaceAbstract } from './PlaceAbstract'
import type { MapsCoordinates } from '../types/mapsTypes'

/**
 * Data of a place from Google Places API (New).
 *
 * Данные о месте из Google Places API (New).
 */
export class GooglePlace extends PlaceAbstract<google.maps.places.Place> {
  /**
   * Finds an address component. The types are checked in the given order.
   *
   * Находит часть адреса. Типы проверяются в указанном порядке.
   * @param types component types by priority / типы по приоритету
   */
  protected findComponent(...types: string[]): google.maps.places.AddressComponent | undefined {
    for (const type of types) {
      const component = this.item?.addressComponents?.find(item => item.types.includes(type))

      if (component) {
        return component
      }
    }

    return undefined
  }

  /**
   * Locality, postal town or second level area.
   *
   * Населённый пункт, почтовый город или район.
   * @returns locality, postal town or second level area / населённый пункт, почтовый город или район
   */
  protected readCity(): string {
    return this.findComponent('locality', 'postal_town', 'administrative_area_level_2')?.longText ?? ''
  }

  /**
   * Coordinates of the location.
   *
   * Координаты точки.
   * @returns coordinates of the location / координаты точки
   */
  protected readCoordinates(): MapsCoordinates | undefined {
    const location = this.item?.location

    return location
      ? { latitude: location.lat(), longitude: location.lng() }
      : undefined
  }

  /**
   * Country name.
   *
   * Название страны.
   * @returns country name / название страны
   */
  protected readCountry(): string {
    return this.findComponent('country')?.longText ?? ''
  }

  /**
   * Country code.
   *
   * Код страны.
   * @returns country code / код страны
   */
  protected readCountryCode(): string {
    return this.findComponent('country')?.shortText ?? ''
  }

  /**
   * Formatted address.
   *
   * Отформатированный адрес.
   * @returns formatted address / отформатированный адрес
   */
  protected readFormattedAddress(): string {
    return this.item?.formattedAddress ?? ''
  }

  /**
   * Place identifier.
   *
   * Идентификатор места.
   * @returns place identifier / идентификатор места
   */
  protected readId(): string {
    return this.item?.id ?? ''
  }

  /**
   * Display name.
   *
   * Отображаемое название.
   * @returns display name / отображаемое название
   */
  protected readName(): string {
    return this.item?.displayName ?? ''
  }

  /**
   * First level administrative area.
   *
   * Административная область первого уровня.
   * @returns first level administrative area / административная область первого уровня
   */
  protected readRegion(): string {
    return this.findComponent('administrative_area_level_1')?.longText ?? ''
  }
}
