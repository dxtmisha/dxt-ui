import { isArray, isString } from '@dxtmisha/functional-basic'

import { PlaceAbstract } from '../abstract/PlaceAbstract'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { MapBounds, MapCoordinates } from '../../types/mapsTypes'
import type { OpenStreetMapNominatimResult } from '../../types/openStreetMapTypes'

/**
 * Place data parsed from an OpenStreetMap Nominatim response.
 *
 * Данные о месте из ответа OpenStreetMap Nominatim.
 */
export class OpenStreetMapPlace extends PlaceAbstract<OpenStreetMapNominatimResult> {
  /**
   * Reads place bounding box from Nominatim `[south, north, west, east]`.
   *
   * Читает границы места из массива Nominatim `[south, north, west, east]`.
   * @returns validated bounding box or undefined / проверенные границы или undefined
   */
  protected readBounds(): MapBounds | undefined {
    const boundingBox: unknown = this.item?.boundingbox

    if (!isArray(boundingBox) || boundingBox.length < 4) {
      return undefined
    }

    const south = this.parseCoordinate(boundingBox[0])
    const north = this.parseCoordinate(boundingBox[1])
    const west = this.parseCoordinate(boundingBox[2])
    const east = this.parseCoordinate(boundingBox[3])
    const northeast: MapCoordinates = { latitude: north, longitude: east }
    const southwest: MapCoordinates = { latitude: south, longitude: west }

    if (
      !isValidCoordinates(northeast)
      || !isValidCoordinates(southwest)
      || south > north
    ) {
      return undefined
    }

    return { northeast, southwest }
  }

  /**
   * Reads city or locality name.
   *
   * Читает название города или населённого пункта.
   * @returns city name / название города
   */
  protected readCity(): string {
    const address = this.item?.address
    return this.readFirstString(
      address?.city,
      address?.town,
      address?.village,
      address?.municipality,
      address?.hamlet,
      address?.isolated_dwelling
    )
  }

  /**
   * Reads and validates geographic coordinates.
   *
   * Читает и проверяет географические координаты.
   * @returns validated coordinates or undefined / проверенные координаты или undefined
   */
  protected readCoordinates(): MapCoordinates | undefined {
    const latitude = this.parseCoordinate(this.item?.lat)
    const longitude = this.parseCoordinate(this.item?.lon)
    const coordinates: MapCoordinates = { latitude, longitude }

    return isValidCoordinates(coordinates) ? coordinates : undefined
  }

  /**
   * Reads country name.
   *
   * Читает название страны.
   * @returns country name / название страны
   */
  protected readCountry(): string {
    return this.item?.address?.country?.trim() ?? ''
  }

  /**
   * Reads ISO country code.
   *
   * Читает код страны.
   * @returns raw country code / исходный код страны
   */
  protected readCountryCode(): string {
    return this.item?.address?.country_code?.trim() ?? ''
  }

  /**
   * Reads district or suburb name.
   *
   * Читает название района или пригорода.
   * @returns district name / название района
   */
  protected readDistrict(): string {
    const address = this.item?.address
    return this.readFirstString(
      address?.city_district,
      address?.district,
      address?.borough,
      address?.suburb,
      address?.quarter,
      address?.neighbourhood
    )
  }

  /**
   * Reads full formatted address.
   *
   * Читает полный отформатированный адрес.
   * @returns formatted address / полный адрес
   */
  protected readFormattedAddress(): string {
    return this.item?.display_name?.trim() ?? ''
  }

  /**
   * Reads house or building number.
   *
   * Читает номер дома или здания.
   * @returns house number / номер дома
   */
  protected readHouseNumber(): string {
    return this.item?.address?.house_number?.trim() ?? ''
  }

  /**
   * Reads OSM typed identifier (`node:123`) or fallback `place_id`.
   *
   * Читает типизированный идентификатор OSM (`node:123`) или резервный `place_id`.
   * @returns place identifier / идентификатор места
   */
  protected readId(): string {
    const elementType = this.item?.osm_type?.trim()
    const rawElementId = this.item?.osm_id
    const elementId = rawElementId !== undefined && rawElementId !== null
      ? String(rawElementId).trim()
      : ''

    if (elementType && elementId) {
      return `${elementType}:${elementId}`
    }

    const rawPlaceId = this.item?.place_id

    if (rawPlaceId !== undefined && rawPlaceId !== null) {
      return String(rawPlaceId).trim()
    }

    return ''
  }

  /**
   * Reads display name, falling back to the first non-empty segment of `display_name` when `name` is blank.
   *
   * Читает отображаемое название, используя первый непустой сегмент `display_name`, если `name` пустое.
   * @returns display name / отображаемое название
   */
  protected readName(): string {
    const primaryName = this.item?.name?.trim()

    if (primaryName) {
      return primaryName
    }

    return this.item?.display_name
      ?.split(',')
      .map(segment => segment.trim())
      .find(Boolean) ?? ''
  }

  /**
   * Reads postal code.
   *
   * Читает почтовый индекс.
   * @returns postal code / почтовый индекс
   */
  protected readPostalCode(): string {
    return this.item?.address?.postcode?.trim() ?? ''
  }

  /**
   * Reads region or state name.
   *
   * Читает название области или региона.
   * @returns region name / название области
   */
  protected readRegion(): string {
    const address = this.item?.address
    return this.readFirstString(
      address?.state,
      address?.region,
      address?.province,
      address?.state_district,
      address?.county
    )
  }

  /**
   * Reads street or road name.
   *
   * Читает название улицы или дороги.
   * @returns street name / название улицы
   */
  protected readStreet(): string {
    const address = this.item?.address
    return this.readFirstString(address?.road, address?.pedestrian)
  }

  /**
   * Reads deduplicated OSM place category and type labels.
   *
   * Читает уникальные метки категории и типа места OSM.
   * @returns list of place types / список типов места
   */
  protected readTypes(): readonly string[] {
    const types: string[] = []
    const primaryType = this.readFirstString(this.item?.category, this.item?.class)
    const secondaryType = this.item?.type?.trim()

    if (primaryType) {
      types.push(primaryType)
    }

    if (secondaryType && secondaryType !== primaryType) {
      types.push(secondaryType)
    }

    return types
  }

  /**
   * Parses a numeric coordinate from string or number while rejecting blank strings.
   *
   * Преобразует координату из строки или числа, отклоняя пустые строки.
   * @param value raw coordinate value / исходное значение координаты
   * @returns parsed number or NaN / число или NaN
   */
  private parseCoordinate(value: unknown): number {
    if (typeof value === 'number') {
      return value
    }

    if (isString(value)) {
      const trimmed = value.trim()
      return trimmed ? Number(trimmed) : Number.NaN
    }

    return Number.NaN
  }

  /**
   * Returns the first non-empty trimmed string from the provided candidates.
   *
   * Возвращает первую непустую обрезанную строку из списка кандидатов.
   * @param values candidate string values / строки-кандидаты
   * @returns first non-empty string or empty string / первая непустая строка или пустая строка
   */
  private readFirstString(...values: readonly (string | undefined)[]): string {
    for (const value of values) {
      const trimmed = value?.trim()

      if (trimmed) {
        return trimmed
      }
    }

    return ''
  }
}
