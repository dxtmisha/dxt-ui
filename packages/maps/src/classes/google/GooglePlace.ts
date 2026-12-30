/// <reference types="google.maps" />

import { PlaceAbstract } from '../abstract/PlaceAbstract'
import type { MapBounds, MapCoordinates } from '../../types/mapsTypes'

/**
 * Place data returned by Google Places API (New).
 *
 * Данные о месте из Google Places API (New).
 */
export class GooglePlace extends PlaceAbstract<google.maps.places.Place> {
  /**
   * Finds the first matching address component following priority order.
   *
   * Находит первый подходящий компонент адреса по порядку приоритета.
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

  /** Reads viewport bounds / Читает границы области просмотра */
  protected readBounds(): MapBounds | undefined {
    const viewport = this.item?.viewport

    if (!viewport) {
      return undefined
    }

    const northeast = viewport.getNorthEast()
    const southwest = viewport.getSouthWest()

    return {
      northeast: { latitude: northeast.lat(), longitude: northeast.lng() },
      southwest: { latitude: southwest.lat(), longitude: southwest.lng() }
    }
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    return this.findComponent('locality', 'postal_town', 'administrative_area_level_2')?.longText ?? ''
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const location = this.item?.location

    return location
      ? { latitude: location.lat(), longitude: location.lng() }
      : undefined
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return this.findComponent('country')?.longText ?? ''
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return this.findComponent('country')?.shortText ?? ''
  }

  /** Reads district or sublocality / Читает район или микрорайон */
  protected readDistrict(): string {
    return this.findComponent('sublocality_level_1', 'sublocality', 'neighborhood')?.longText ?? ''
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.formattedAddress ?? ''
  }

  /** Reads house or street number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.findComponent('street_number')?.longText ?? ''
  }

  /** Reads place identifier / Читает идентификатор места */
  protected readId(): string {
    return this.item?.id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.displayName ?? ''
  }

  /** Reads postal code / Читает почтовый индекс */
  protected readPostalCode(): string {
    return this.findComponent('postal_code')?.longText ?? ''
  }

  /** Reads region name / Читает название области */
  protected readRegion(): string {
    return this.findComponent('administrative_area_level_1')?.longText ?? ''
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    return this.findComponent('route')?.longText ?? ''
  }

  /** Reads Google place types / Читает типы места Google */
  protected readTypes(): readonly string[] {
    return this.item?.types ?? []
  }
}
