import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { convertCoordinates } from '../../functions/convertCoordinates'
import type { MapCoordinates, MapCoordinateSystem } from '../../types/mapsTypes'
import type { AmapRawPlace } from '../../types/amapTypes'

/** Safely reads string field from AMap response where empty values may be returned as `[]` / Читает строковое поле AMap */
function readAmapString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

/** Parses AMap `"longitude,latitude"` string / Парсит строку координат AMap */
function parseAmapLocation(raw: unknown): MapCoordinates | undefined {
  if (typeof raw !== 'string' || !raw.includes(',')) {
    return undefined
  }

  const [longitudeText, latitudeText] = raw.split(',')
  const longitude = Number(longitudeText)
  const latitude = Number(latitudeText)

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return undefined
  }

  return { latitude, longitude }
}

/**
 * Place data returned by AMap (Gaode / 高德地图) REST API v3.
 *
 * Данные о месте из ответа AMap (Gaode / 高德地图) REST API v3.
 */
export class AmapPlace extends PlaceAbstract<AmapRawPlace> {
  /**
   * Constructor
   * @param item raw AMap place / сырой объект AMap
   * @param language response language / язык ответа
   * @param coordinateSystem public coordinate system / внешняя система координат
   */
  constructor(
    item?: AmapRawPlace,
    language?: string,
    protected readonly coordinateSystem: Exclude<MapCoordinateSystem, 'bd09'> = 'wgs84'
  ) {
    super(item, language)
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    return readAmapString(this.item?.city) || readAmapString(this.item?.province)
  }

  /** Reads coordinates converted to the public coordinate system / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    const raw = parseAmapLocation(this.item?.location)
    return raw ? convertCoordinates(raw, 'gcj02', this.coordinateSystem) : undefined
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return readAmapString(this.item?.country) || 'China'
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return 'CN'
  }

  /** Reads district name / Читает название района */
  protected readDistrict(): string {
    return readAmapString(this.item?.district)
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    return this.item?.formatted_address
      ?? (readAmapString(this.item?.address) || readAmapString(this.item?.name))
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return readAmapString(this.item?.streetNumber?.number)
  }

  /** Reads AMap identifier / Читает идентификатор AMap */
  protected readId(): string {
    return this.item?.id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name ?? this.readFormattedAddress()
  }

  /** Reads postal code / Читает почтовый индекс */
  protected readPostalCode(): string {
    return this.item?.postcode ?? ''
  }

  /** Reads region/province name / Читает название провинции */
  protected readRegion(): string {
    return readAmapString(this.item?.province)
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    return readAmapString(this.item?.streetNumber?.street) || readAmapString(this.item?.township)
  }

  /** Reads AMap place type / Читает тип объекта AMap */
  protected readTypes(): readonly string[] {
    return this.item?.type ? this.item.type.split(';').filter(Boolean) : []
  }
}
