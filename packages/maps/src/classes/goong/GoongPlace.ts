import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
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
    return this.item?.compound?.province?.trim() ?? ''
  }

  /** Reads finite geographic coordinates / Читает конечные географические координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const location = this.item?.geometry?.location

    if (!location) {
      return undefined
    }

    const coordinates = { latitude: location.lat, longitude: location.lng }
    return isValidCoordinates(coordinates) ? coordinates : undefined
  }

  /** Reads country name (empty for an empty place) / Читает название страны (пусто для пустого места) */
  protected readCountry(): string {
    return this.item !== undefined ? 'Vietnam' : ''
  }

  /** Reads country code (empty for an empty place) / Читает код страны (пусто для пустого места) */
  protected readCountryCode(): string {
    return this.item !== undefined ? 'VN' : ''
  }

  /** Reads district or commune name / Читает район или коммуну */
  protected readDistrict(): string {
    return this.item?.compound?.district?.trim() || this.item?.compound?.commune?.trim() || ''
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.formatted_address?.trim() || this.item?.name?.trim() || ''
  }

  /** Reads Goong place identifier / Читает идентификатор Goong */
  protected readId(): string {
    return this.item?.place_id?.trim() ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name?.trim() || this.readFormattedAddress()
  }

  /** Reads region/province name / Читает провинцию */
  protected readRegion(): string {
    return this.item?.compound?.province?.trim() ?? ''
  }

  /** Reads street name from address components / Читает название улицы */
  protected readStreet(): string {
    const firstComponent = Array.isArray(this.item?.address_components)
      ? this.item.address_components[0]
      : undefined
    return firstComponent?.long_name?.trim() || firstComponent?.short_name?.trim() || ''
  }

  /** Reads place types / Читает типы объекта */
  protected readTypes(): readonly string[] {
    return Array.isArray(this.item?.types) ? this.item.types : []
  }
}
