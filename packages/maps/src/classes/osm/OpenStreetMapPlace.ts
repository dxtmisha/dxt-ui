import { PlaceAbstract } from '../abstract/PlaceAbstract'
import type { MapBounds, MapCoordinates } from '../../types/mapsTypes'
import type { OpenStreetMapNominatimResult } from '../../types/openStreetMapTypes'

/**
 * Place data parsed from an OpenStreetMap Nominatim response.
 *
 * Данные о месте из ответа OpenStreetMap Nominatim.
 */
export class OpenStreetMapPlace extends PlaceAbstract<OpenStreetMapNominatimResult> {
  /** Reads place bounding box / Читает границы места */
  protected readBounds(): MapBounds | undefined {
    const box = this.item?.boundingbox

    if (!box || box.length < 4) {
      return undefined
    }

    const south = Number(box[0])
    const north = Number(box[1])
    const west = Number(box[2])
    const east = Number(box[3])

    if ([south, north, west, east].some(value => !Number.isFinite(value))) {
      return undefined
    }

    return {
      northeast: { latitude: north, longitude: east },
      southwest: { latitude: south, longitude: west }
    }
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    const address = this.item?.address
    return address?.city ?? address?.town ?? address?.village ?? address?.municipality ?? ''
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const latitude = this.item?.lat !== undefined ? Number(this.item.lat) : Number.NaN
    const longitude = this.item?.lon !== undefined ? Number(this.item.lon) : Number.NaN

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return undefined
    }

    return { latitude, longitude }
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return this.item?.address?.country ?? ''
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return this.item?.address?.country_code ?? ''
  }

  /** Reads district or suburb / Читает район */
  protected readDistrict(): string {
    const address = this.item?.address
    return address?.city_district ?? address?.district ?? address?.suburb ?? address?.neighbourhood ?? ''
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.display_name ?? ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.item?.address?.house_number ?? ''
  }

  /** Reads OSM typed identifier / Читает идентификатор OSM */
  protected readId(): string {
    if (this.item?.osm_type && this.item.osm_id !== undefined) {
      return `${this.item.osm_type}:${this.item.osm_id}`
    }

    return this.item?.place_id !== undefined ? String(this.item.place_id) : ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name ?? this.item?.display_name?.split(',')[0]?.trim() ?? ''
  }

  /** Reads postal code / Читает почтовый индекс */
  protected readPostalCode(): string {
    return this.item?.address?.postcode ?? ''
  }

  /** Reads region name / Читает название области */
  protected readRegion(): string {
    const address = this.item?.address
    return address?.state ?? address?.region ?? address?.province ?? address?.county ?? ''
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    const address = this.item?.address
    return address?.road ?? address?.pedestrian ?? ''
  }

  /** Reads OSM place types / Читает типы места */
  protected readTypes(): readonly string[] {
    const types: string[] = []

    if (this.item?.category) {
      types.push(this.item.category)
    } else if (this.item?.class) {
      types.push(this.item.class)
    }

    if (this.item?.type) {
      types.push(this.item.type)
    }

    return types
  }
}
