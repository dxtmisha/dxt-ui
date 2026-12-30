import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapBounds, MapCoordinates } from '../../types/mapsTypes'
import type { YandexGeoObject } from '../../types/yandexMapsTypes'

/** Parses a space-separated `"longitude latitude"` pair / Парсит строку координат Yandex */
function parseYandexPoint(rawPoint?: string): MapCoordinates | undefined {
  if (!rawPoint) {
    return undefined
  }

  const parts = rawPoint.trim().split(/\s+/)

  if (parts.length < 2) {
    return undefined
  }

  const coordinates: MapCoordinates = {
    latitude: Number(parts[1]),
    longitude: Number(parts[0])
  }

  return isValidCoordinates(coordinates) ? coordinates : undefined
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
    const metadata = this.item?.metaDataProperty?.GeocoderMetaData
    return metadata?.Address?.formatted || metadata?.text || this.item?.name || ''
  }

  /** Reads house number / Читает номер дома */
  protected readHouseNumber(): string {
    return this.findComponent('house')
  }

  /** Reads identifier or URI / Читает идентификатор */
  protected readId(): string {
    return this.item?.uri || this.item?.metaDataProperty?.GeocoderMetaData?.id || ''
  }

  /** Reads display name / Читает отображаемое название */
  protected readName(): string {
    return this.item?.name || this.readFormattedAddress()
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

  /**
   * Finds the most specific address component of the given kind.
   * Yandex Geocoder orders components from broadest to most specific (e.g. federal district before oblast).
   *
   * Находит наиболее точный компонент адреса указанного типа.
   * Яндекс Геокодер располагает компоненты от общего к частному (например, федеральный округ перед областью).
   */
  private findComponent(kind: string): string {
    const components = this.item?.metaDataProperty?.GeocoderMetaData?.Address?.Components

    if (!components) {
      return ''
    }

    for (let index = components.length - 1; index >= 0; index--) {
      const component = components[index]

      if (component.kind === kind && component.name) {
        return component.name
      }
    }

    return ''
  }
}
