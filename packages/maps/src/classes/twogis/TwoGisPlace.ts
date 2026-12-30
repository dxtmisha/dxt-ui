import { PlaceAbstract } from '../abstract/PlaceAbstract'
import type { MapCoordinates } from '../../types/mapsTypes'
import type { TwoGisCatalogItem } from '../../types/twoGisTypes'

/**
 * Place data returned by 2GIS Catalog API 3.0.
 *
 * Данные о месте из ответа 2GIS Catalog API 3.0.
 */
export class TwoGisPlace extends PlaceAbstract<TwoGisCatalogItem> {
  /** Reads city name / Читает название города */
  protected readCity(): string {
    return this.findDivision('city') || this.findDivision('settlement')
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const point = this.item?.point

    if (point?.lat === undefined || point.lon === undefined) {
      return undefined
    }

    return { latitude: point.lat, longitude: point.lon }
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return this.findDivision('country')
  }

  /** 2GIS Catalog responses typically expose country names rather than ISO codes */
  protected readCountryCode(): string {
    return ''
  }

  /** Reads district name / Читает название района */
  protected readDistrict(): string {
    return this.findDivision('district') || this.findDivision('living_area')
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.full_name ?? this.item?.address_name ?? this.item?.name ?? ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    const component = this.item?.address?.components?.find(item => item.number !== undefined)
    return component?.number ?? ''
  }

  /** Reads 2GIS identifier / Читает идентификатор 2GIS */
  protected readId(): string {
    return this.item?.id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name ?? this.item?.address_name ?? ''
  }

  /** Reads postal code / Читает почтовый индекс */
  protected readPostalCode(): string {
    return this.item?.address?.postcode ?? ''
  }

  /** Reads region name / Читает название области */
  protected readRegion(): string {
    return this.findDivision('region')
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    const component = this.item?.address?.components?.find(item => item.street !== undefined)
    return component?.street ?? ''
  }

  /** Reads 2GIS item types / Читает типы объекта 2GIS */
  protected readTypes(): readonly string[] {
    const types: string[] = []

    if (this.item?.type) {
      types.push(this.item.type)
    }

    if (this.item?.subtype) {
      types.push(this.item.subtype)
    }

    return types
  }

  /** Finds an administrative division by type / Находит административную единицу по типу */
  private findDivision(type: string): string {
    return this.item?.adm_div?.find(division => division.type === type)?.name ?? ''
  }
}
