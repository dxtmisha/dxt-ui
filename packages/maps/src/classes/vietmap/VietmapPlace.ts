import { PlaceAbstract } from '../abstract/PlaceAbstract'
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
    return this.item?.city ?? this.findBoundary(0)
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    if (this.item?.lat === undefined || this.item.lng === undefined) {
      return undefined
    }

    return { latitude: this.item.lat, longitude: this.item.lng }
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return 'Vietnam'
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return 'VN'
  }

  /** Reads district or ward name / Читает район */
  protected readDistrict(): string {
    return this.item?.district ?? this.item?.ward ?? this.findBoundary(1)
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.display ?? this.item?.address ?? this.item?.name ?? ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.item?.hs_num ?? ''
  }

  /** Reads Vietmap reference identifier / Читает идентификатор Vietmap */
  protected readId(): string {
    return this.item?.ref_id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name ?? this.readFormattedAddress()
  }

  /** Reads region/city name / Читает область или город */
  protected readRegion(): string {
    return this.item?.city ?? this.findBoundary(0)
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    return this.item?.street ?? ''
  }

  /** Reads Vietmap place categories / Читает категории объекта */
  protected readTypes(): readonly string[] {
    return this.item?.categories ?? []
  }

  /** Finds a boundary name by Vietmap administrative level type / Находит границу по уровню */
  private findBoundary(level: number): string {
    const boundary = this.item?.boundaries?.find(item => item.type === level)
    return boundary?.full_name ?? boundary?.name ?? ''
  }
}
