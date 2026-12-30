import { PlaceAbstract } from '../abstract/PlaceAbstract'
import type { MapBounds, MapCoordinates } from '../../types/mapsTypes'
import type { YandexGeoObject } from '../../types/yandexMapsTypes'

/** Parses a space-separated `"longitude latitude"` pair / Парсит строку координат Yandex */
function parseYandexPoint(raw?: string): MapCoordinates | undefined {
  if (!raw) {
    return undefined
  }

  const parts = raw.trim().split(/\s+/)

  if (parts.length < 2) {
    return undefined
  }

  const longitude = Number(parts[0])
  const latitude = Number(parts[1])

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return undefined
  }

  return { latitude, longitude }
}

/**
 * Place data returned by Yandex Geocoder 1.x.
 *
 * Данные о месте из ответа Яндекс Геокодера 1.x.
 */
export class YandexPlace extends PlaceAbstract<YandexGeoObject> {
  /** Reads bounding box / Читает границы области */
  protected readBounds(): MapBounds | undefined {
    const envelope = this.item?.boundedBy?.Envelope
    const southwest = parseYandexPoint(envelope?.lowerCorner)
    const northeast = parseYandexPoint(envelope?.upperCorner)

    if (!southwest || !northeast) {
      return undefined
    }

    return { northeast, southwest }
  }

  /** Reads city name / Читает название города */
  protected readCity(): string {
    return this.findComponent('locality')
  }

  /** Reads coordinates / Читает координаты */
  protected readCoordinates(): MapCoordinates | undefined {
    return parseYandexPoint(this.item?.Point?.pos)
  }

  /** Reads country name / Читает название страны */
  protected readCountry(): string {
    return this.findComponent('country')
  }

  /** Reads country code / Читает код страны */
  protected readCountryCode(): string {
    return this.item?.metaDataProperty?.GeocoderMetaData?.Address?.country_code ?? ''
  }

  /** Reads district name / Читает название района */
  protected readDistrict(): string {
    return this.findComponent('district') || this.findComponent('area')
  }

  /** Reads formatted address / Читает полный адрес */
  protected readFormattedAddress(): string {
    const meta = this.item?.metaDataProperty?.GeocoderMetaData
    return meta?.Address?.formatted ?? meta?.text ?? this.item?.name ?? ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.findComponent('house')
  }

  /** Reads identifier or URI / Читает идентификатор */
  protected readId(): string {
    return this.item?.uri ?? this.item?.metaDataProperty?.GeocoderMetaData?.id ?? ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name ?? this.readFormattedAddress()
  }

  /** Reads postal code / Читает почтовый индекс */
  protected readPostalCode(): string {
    return this.item?.metaDataProperty?.GeocoderMetaData?.Address?.postal_code ?? ''
  }

  /** Reads region name / Читает название области */
  protected readRegion(): string {
    return this.findComponent('province')
  }

  /** Reads street name / Читает название улицы */
  protected readStreet(): string {
    return this.findComponent('street')
  }

  /** Reads Yandex object kind / Читает тип объекта Yandex */
  protected readTypes(): readonly string[] {
    const kind = this.item?.metaDataProperty?.GeocoderMetaData?.kind
    return kind ? [kind] : []
  }

  /** Finds an address component by kind / Находит компонент адреса по типу */
  private findComponent(kind: string): string {
    const components = this.item?.metaDataProperty?.GeocoderMetaData?.Address?.Components
    return components?.find(component => component.kind === kind)?.name ?? ''
  }
}
