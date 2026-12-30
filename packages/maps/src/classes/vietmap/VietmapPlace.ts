import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapCoordinates } from '../../types/mapsTypes'
import type { VietmapRawPlace } from '../../types/vietmapTypes'

/**
 * Place data returned by Vietmap (Vietnam) REST API v3.
 *
 * Данные о месте из ответа Vietmap (Вьетнам) REST API v3.
 */
export class VietmapPlace extends PlaceAbstract<VietmapRawPlace> {
  /** Reads city name / Читает название города */
  protected readCity(): string {
    return this.item?.city?.trim() || this.findBoundary(0)
  }

  /** Reads finite geographic coordinates / Читает конечные географические координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    if (!this.item) {
      return undefined
    }

    const coordinates = { latitude: this.item.lat, longitude: this.item.lng }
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

  /** Reads district or ward name / Читает район или квартал */
  protected readDistrict(): string {
    return this.item?.district?.trim()
      || this.item?.ward?.trim()
      || this.findBoundary(1)
      || this.findBoundary(2)
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.display?.trim()
      || this.item?.address?.trim()
      || this.item?.name?.trim()
      || ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.item?.hs_num?.trim() ?? ''
  }

  /** Reads Vietmap reference identifier / Читает идентификатор Vietmap */
  protected readId(): string {
    return this.item?.ref_id?.trim() ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name?.trim() || this.readFormattedAddress()
  }

  /** Reads region/city name / Читает область или город */
  protected readRegion(): string {
    return this.item?.city?.trim() || this.findBoundary(0)
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    return this.item?.street?.trim() ?? ''
  }

  /** Reads Vietmap place categories / Читает категории объекта */
  protected readTypes(): readonly string[] {
    return Array.isArray(this.item?.categories) ? this.item.categories : []
  }

  /** Finds a boundary name by Vietmap administrative level type / Находит границу по уровню */
  private findBoundary(level: number): string {
    if (!Array.isArray(this.item?.boundaries)) {
      return ''
    }

    const boundary = this.item.boundaries.find(item => item?.type === level)
    return boundary?.full_name?.trim() || boundary?.name?.trim() || ''
  }
}
