import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapCoordinates } from '../../types/mapsTypes'
import type { TwoGisCatalogItem } from '../../types/twoGisTypes'

/** Known 2GIS country names mapped to ISO 3166-1 alpha-2 codes / Соответствие названий стран 2GIS кодам ISO 3166-1 alpha-2 */
const TWOGIS_COUNTRY_CODES = /* #__PURE__ */ new Map<string, string>([
  ['russia', 'RU'],
  ['россия', 'RU'],
  ['российская федерация', 'RU'],
  ['kazakhstan', 'KZ'],
  ['казахстан', 'KZ'],
  ['республика казахстан', 'KZ'],
  ['belarus', 'BY'],
  ['беларусь', 'BY'],
  ['белоруссия', 'BY'],
  ['республика беларусь', 'BY'],
  ['kyrgyzstan', 'KG'],
  ['кыргызстан', 'KG'],
  ['киргизия', 'KG'],
  ['uzbekistan', 'UZ'],
  ['узбекистан', 'UZ'],
  ['azerbaijan', 'AZ'],
  ['азербайджан', 'AZ'],
  ['armenia', 'AM'],
  ['армения', 'AM'],
  ['georgia', 'GE'],
  ['грузия', 'GE'],
  ['tajikistan', 'TJ'],
  ['таджикистан', 'TJ'],
  ['ukraine', 'UA'],
  ['украина', 'UA'],
  ['united arab emirates', 'AE'],
  ['uae', 'AE'],
  ['оаэ', 'AE'],
  ['объединённые арабские эмираты', 'AE'],
  ['объединенные арабские эмираты', 'AE'],
  ['saudi arabia', 'SA'],
  ['саудовская аравия', 'SA'],
  ['qatar', 'QA'],
  ['катар', 'QA'],
  ['kuwait', 'KW'],
  ['кувейт', 'KW'],
  ['bahrain', 'BH'],
  ['бахрейн', 'BH'],
  ['oman', 'OM'],
  ['оман', 'OM'],
  ['cyprus', 'CY'],
  ['кипр', 'CY'],
  ['czechia', 'CZ'],
  ['czech republic', 'CZ'],
  ['чехия', 'CZ'],
  ['italy', 'IT'],
  ['италия', 'IT'],
  ['chile', 'CL'],
  ['чили', 'CL']
])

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

    const coordinates: MapCoordinates = {
      latitude: point.lat,
      longitude: point.lon
    }

    return isValidCoordinates(coordinates) ? coordinates : undefined
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return this.findDivision('country')
  }

  /**
   * Reads ISO 3166-1 alpha-2 country code from an explicit `country_code` field
   * or maps the 2GIS `adm_div` country name to its canonical code.
   *
   * Читает ISO-код страны из явного поля `country_code` или определяет его по названию страны из `adm_div`.
   */
  protected readCountryCode(): string {
    const explicitCode = this.item?.country_code?.trim()

    if (explicitCode) {
      return explicitCode
    }

    const countryName = this.readCountry().trim().toLowerCase()
    return countryName ? (TWOGIS_COUNTRY_CODES.get(countryName) ?? '') : ''
  }

  /** Reads district name / Читает название района */
  protected readDistrict(): string {
    return this.findDivision('district')
      || this.findDivision('district_area')
      || this.findDivision('living_area')
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.full_name
      || this.item?.full_address_name?.trim()
      || this.item?.address_name
      || this.item?.name
      || ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    const component = this.item?.address?.components?.find(item => Boolean(item.number))
    return component?.number ?? ''
  }

  /** Reads 2GIS identifier / Читает идентификатор 2GIS */
  protected readId(): string {
    return this.item?.id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name || this.item?.address_name || this.item?.full_name || ''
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
    const component = this.item?.address?.components?.find(item => Boolean(item.street))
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
    return this.item?.adm_div?.find(division => division.type === type && Boolean(division.name))?.name ?? ''
  }
}
