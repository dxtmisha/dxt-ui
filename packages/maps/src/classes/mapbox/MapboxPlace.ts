import { isArray } from '@dxtmisha/functional-basic'

import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapBounds, MapCoordinates } from '../../types/mapsTypes'
import type { MapboxFeature } from '../../types/mapboxTypes'

/**
 * Place data returned by Mapbox Geocoding API v6.
 *
 * Данные о месте из ответа Mapbox Geocoding API v6.
 */
export class MapboxPlace extends PlaceAbstract<MapboxFeature> {
  /** Reads bounding box / Читает границы области */
  protected readBounds(): MapBounds | undefined {
    const boundingBox = this.item?.properties?.bbox

    if (!isArray<number>(boundingBox) || boundingBox.length < 4) {
      return undefined
    }

    const southwest: MapCoordinates = {
      longitude: boundingBox[0],
      latitude: boundingBox[1]
    }
    const northeast: MapCoordinates = {
      longitude: boundingBox[2],
      latitude: boundingBox[3]
    }

    return isValidCoordinates(southwest) && isValidCoordinates(northeast)
      ? { southwest, northeast }
      : undefined
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    const context = this.item?.properties?.context
    return context?.place?.name || context?.locality?.name || ''
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const coordinates = this.item?.geometry?.coordinates

    if (!isArray<number>(coordinates) || coordinates.length < 2) {
      return undefined
    }

    const resolved: MapCoordinates = {
      longitude: coordinates[0],
      latitude: coordinates[1]
    }

    return isValidCoordinates(resolved) ? resolved : undefined
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return this.item?.properties?.context?.country?.name ?? ''
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return this.item?.properties?.context?.country?.country_code ?? ''
  }

  /** Reads district or neighborhood / Читает район */
  protected readDistrict(): string {
    const context = this.item?.properties?.context
    return context?.district?.name || context?.neighborhood?.name || ''
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    const properties = this.item?.properties
    return properties?.full_address || properties?.place_formatted || properties?.name || ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.item?.properties?.context?.address?.address_number ?? ''
  }

  /** Reads Mapbox identifier / Читает идентификатор Mapbox */
  protected readId(): string {
    return this.item?.properties?.mapbox_id || this.item?.id || ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.properties?.name_preferred || this.item?.properties?.name || ''
  }

  /** Reads postal code / Читает почтовый индекс */
  protected readPostalCode(): string {
    return this.item?.properties?.context?.postcode?.name ?? ''
  }

  /** Reads region name / Читает название области */
  protected readRegion(): string {
    return this.item?.properties?.context?.region?.name ?? ''
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    const context = this.item?.properties?.context
    return context?.street?.name || context?.address?.street_name || ''
  }

  /** Reads Mapbox feature type / Читает тип объекта Mapbox */
  protected readTypes(): readonly string[] {
    const featureType = this.item?.properties?.feature_type
    return featureType ? [featureType] : []
  }
}
