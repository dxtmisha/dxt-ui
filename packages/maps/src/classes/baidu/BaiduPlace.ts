import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { convertCoordinates } from '../../functions/convertCoordinates'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapCoordinates, MapCoordinateSystem } from '../../types/mapsTypes'
import type { BaiduRawPlace } from '../../types/baiduMapsTypes'

/**
 * Place data returned by Baidu Maps (百度地图) Web Service API.
 *
 * Данные о месте из ответа Baidu Maps (百度地图) Web Service API.
 */
export class BaiduPlace extends PlaceAbstract<BaiduRawPlace> {
  /**
   * Constructor
   * @param item raw Baidu place / сырой объект Baidu
   * @param language response language / язык ответа
   * @param coordinateSystem public coordinate system / внешняя система координат
   */
  constructor(
    item?: BaiduRawPlace,
    language?: string,
    protected readonly coordinateSystem: Exclude<MapCoordinateSystem, 'gcj02'> = 'wgs84'
  ) {
    super(item, language)
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    return this.item?.addressComponent?.city || this.item?.city || ''
  }

  /** Reads coordinates converted to the public coordinate system / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const location = this.item?.location

    if (location?.lat === undefined || location.lng === undefined) {
      return undefined
    }

    const coordinates: MapCoordinates = {
      latitude: location.lat,
      longitude: location.lng
    }

    if (!isValidCoordinates(coordinates)) {
      return undefined
    }

    return convertCoordinates(coordinates, 'bd09', this.coordinateSystem)
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    if (!this.hasData()) {
      return ''
    }

    return this.item?.addressComponent?.country?.trim() || 'China'
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    if (!this.hasData()) {
      return ''
    }

    return this.item?.addressComponent?.country_code_iso2?.trim() || 'CN'
  }

  /** Reads district name / Читает название района */
  protected readDistrict(): string {
    return this.item?.addressComponent?.district || this.item?.district || this.item?.area || ''
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.formatted_address || this.item?.address || this.item?.name || ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.item?.addressComponent?.street_number || this.item?.street_number || ''
  }

  /** Reads Baidu identifier / Читает идентификатор Baidu */
  protected readId(): string {
    return this.item?.uid ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name || this.readFormattedAddress()
  }

  /** Reads region/province name / Читает название провинции */
  protected readRegion(): string {
    return this.item?.addressComponent?.province || this.item?.province || ''
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    return this.item?.addressComponent?.street || this.item?.street || ''
  }

  /** Reads Baidu place tags / Читает типы объекта Baidu */
  protected readTypes(): readonly string[] {
    const tag = this.item?.tag?.trim()

    if (tag) {
      return [tag]
    }

    const level = this.item?.level?.trim()

    if (level) {
      return [level]
    }

    return []
  }
}
