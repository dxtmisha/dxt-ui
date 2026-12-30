import { PlaceAbstract } from '../abstract/PlaceAbstract'
import type { MapCoordinates } from '../../types/mapsTypes'
import type { GoongRawPlace } from '../../types/goongMapsTypes'

/**
 * Place data returned by Goong Maps (Vietnam) API.
 *
 * Данные о месте из ответа Goong Maps (Вьетнам) API.
 */
export class GoongPlace extends PlaceAbstract<GoongRawPlace> {
  /** Reads city or province name / Читает город или провинцию */
  protected readCity(): string {
    return this.item?.compound?.province ?? ''
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const location = this.item?.geometry?.location

    if (location?.lat === undefined || location.lng === undefined) {
      return undefined
    }

    return { latitude: location.lat, longitude: location.lng }
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return 'Vietnam'
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return 'VN'
  }

  /** Reads district or commune name / Читает район */
  protected readDistrict(): string {
    return this.item?.compound?.district ?? this.item?.compound?.commune ?? ''
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.formatted_address ?? this.item?.name ?? ''
  }

  /** Reads Goong place identifier / Читает идентификатор Goong */
  protected readId(): string {
    return this.item?.place_id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name ?? this.readFormattedAddress()
  }

  /** Reads region/province name / Читает провинцию */
  protected readRegion(): string {
    return this.item?.compound?.province ?? ''
  }

  /** Reads street name from address components / Читает название улицы */
  protected readStreet(): string {
    return this.item?.address_components?.[0]?.long_name ?? ''
  }

  /** Reads place types / Читает типы объекта */
  protected readTypes(): readonly string[] {
    return this.item?.types ?? []
  }
}
