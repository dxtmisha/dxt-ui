/// <reference types="google.maps" />

import { isFunction } from '@dxtmisha/functional-basic'

import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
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
   * @param types candidate Google address component types / искомые типы компонентов адреса Google
   * @returns matching address component or undefined / найденный компонент адреса или undefined
   */
  protected findComponent(...types: string[]): google.maps.places.AddressComponent | undefined {
    const components = this.item?.addressComponents

    if (!components?.length) {
      return undefined
    }

    for (const type of types) {
      const component = components.find(item => item.types.includes(type))

      if (component) {
        return component
      }
    }

    return undefined
  }

  /** Reads viewport bounds / Читает границы области просмотра */
  protected readBounds(): MapBounds | undefined {
    const viewport = this.item?.viewport

    if (!viewport || (isFunction(viewport.isEmpty) && viewport.isEmpty())) {
      return undefined
    }

    const viewportNorthEast = viewport.getNorthEast()
    const viewportSouthWest = viewport.getSouthWest()
    const northeast: MapCoordinates = {
      latitude: viewportNorthEast.lat(),
      longitude: viewportNorthEast.lng()
    }
    const southwest: MapCoordinates = {
      latitude: viewportSouthWest.lat(),
      longitude: viewportSouthWest.lng()
    }

    return isValidCoordinates(northeast) && isValidCoordinates(southwest)
      ? { northeast, southwest }
      : undefined
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    return this.findComponent('locality', 'postal_town', 'administrative_area_level_2')?.longText ?? ''
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const location = this.item?.location

    if (!location) {
      return undefined
    }

    const coordinates: MapCoordinates = {
      latitude: location.lat(),
      longitude: location.lng()
    }

    return isValidCoordinates(coordinates) ? coordinates : undefined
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
