/// <reference types="google.maps" />

import { isFunction, type ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { GooglePlace } from './GooglePlace'
import { fetchGooglePlace, GOOGLE_PLACE_FIELDS } from '../../functions/fetchGooglePlace'
import { isValidCoordinates } from '../../functions/isValidCoordinates'
import type { GoogleMapLoader } from './GoogleMapLoader'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'
import type {
  MapBounds,
  MapCoordinates,
  PlaceAddressSearchOptions,
  PlaceAutocompleteOptions,
  PlaceNearbySearchOptions,
  PlaceSearchOptions,
  PlaceSuggestion,
  PlaceType
} from '../../types/mapsTypes'

/** Autocomplete primary type filters mapped from semantic PlaceType / Фильтры первичного типа для автодополнения */
const GOOGLE_PRIMARY_TYPES: Partial<Record<PlaceType, string>> = {
  country: 'country',
  region: 'administrative_area_level_1',
  city: '(cities)',
  district: 'sublocality',
  street: 'route',
  address: 'street_address',
  pointOfInterest: 'point_of_interest'
}

/** Maximum number of region codes accepted by Google / Максимум кодов стран, принимаемых Google */
const GOOGLE_REGION_CODES_LIMIT = 15

/** Default maximum number of nearby results / Количество ближайших результатов по умолчанию */
const GOOGLE_DEFAULT_NEARBY_LIMIT = 10

/** Minimum result count accepted by Google Places search APIs / Минимальное число результатов для поиска Google Places */
const GOOGLE_MIN_RESULT_COUNT = 1

/** Maximum result count accepted by Google Places search APIs / Максимальное число результатов для поиска Google Places */
const GOOGLE_MAX_RESULT_COUNT = 20

/** Default radius in meters for nearby search / Радиус по умолчанию для поиска поблизости в метрах */
const GOOGLE_DEFAULT_NEARBY_RADIUS = 1000

/** Default radius in meters for autocomplete location bias / Радиус по умолчанию для приоритета автодополнения в метрах */
const GOOGLE_DEFAULT_BIAS_RADIUS = 5000

/** Maximum circle radius in meters accepted by Google Places API (New) / Максимальный радиус окружности в метрах для Google Places API (New) */
const GOOGLE_MAX_RADIUS = 50_000

/** Geocoding result types skipped during reverse geocoding / Типы результатов, пропускаемые при обратном геокодировании */
const GOOGLE_SKIPPED_RESULT_TYPES = /* #__PURE__ */ new Set(['plus_code', 'premise'])

/**
 * Places service built on Google Places API (New) and Geocoding API.
 * `autocomplete` returns lightweight predictions without Place Details billing.
 *
 * Сервис мест на базе Google Places API (New) и Geocoding API.
 * `autocomplete` возвращает лёгкие подсказки без дополнительных запросов Place Details.
 */
export class GooglePlacesService extends PlacesServiceAbstract<google.maps.places.Place, GooglePlace> {
  /**
   * Constructor
   * @param loader Google Maps loader / загрузчик Google Maps
   * @param rules optional place normalization rules / необязательные правила нормализации мест
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoogleMapLoader,
    rules?: PlaceRulesContract<GooglePlace>,
    errorCenter?: ErrorCenterInstance
  ) {
    super(rules, errorCenter)
  }

  /** Creates an empty Google place / Создаёт пустое место Google */
  protected createEmptyPlace(): GooglePlace {
    return new GooglePlace(undefined, this.loader.getLanguage())
  }

  /** Fetches lightweight autocomplete suggestions / Запрашивает лёгкие подсказки автодополнения */
  protected async fetchAutocomplete(
    query: string,
    countryCodes: readonly string[],
    options: PlaceAutocompleteOptions
  ): Promise<PlaceSuggestion[]> {
    if (this.isEmptyLimit(options.limit)) {
      return []
    }

    const { AutocompleteSuggestion } = await this.loader.importLibrary('places')
    const resolvedLanguage = options.language?.trim() || this.loader.getLanguage()
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions(
      this.buildAutocompleteRequest(query, countryCodes, resolvedLanguage, options, options.type)
    )

    const mapped: PlaceSuggestion[] = []

    for (const suggestion of suggestions) {
      const prediction = suggestion.placePrediction

      if (!prediction) {
        continue
      }

      const fullText = prediction.text?.text ?? ''
      const title = prediction.mainText?.text ?? fullText
      const subtitle = prediction.secondaryText?.text ?? ''

      mapped.push({
        id: prediction.placeId,
        title,
        subtitle,
        fullText,
        types: prediction.types ?? []
      })
    }

    return mapped
  }

  /** Reverse geocodes coordinates using Google Geocoder + Place Details / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<GooglePlace> {
    const resolvedLanguage = language?.trim() || this.loader.getLanguage()
    const { Geocoder } = await this.loader.importLibrary('geocoding')
    const { results } = await new Geocoder().geocode({
      location: { lat: coordinates.latitude, lng: coordinates.longitude },
      language: resolvedLanguage
    })
    const match = results.find(
      item => !item.types.some(type => GOOGLE_SKIPPED_RESULT_TYPES.has(type))
    )

    if (!match?.place_id) {
      return this.createEmptyPlace()
    }

    return this.fetchById(match.place_id, resolvedLanguage)
  }

  /** Loads Google Place details by ID / Загружает детали места Google по идентификатору */
  protected async fetchById(placeId: string, language?: string): Promise<GooglePlace> {
    const resolvedLanguage = language?.trim() || this.loader.getLanguage()
    const { Place } = await this.loader.importLibrary('places')
    const place = await fetchGooglePlace(
      new Place({ id: placeId, requestedLanguage: resolvedLanguage })
    )
    return new GooglePlace(place, resolvedLanguage)
  }

  /** Searches nearby places using Google Places API (New) / Ищет ближайшие места */
  protected async fetchNearby(
    coordinates: MapCoordinates,
    options: PlaceNearbySearchOptions
  ): Promise<GooglePlace[]> {
    if (this.isEmptyLimit(options.limit)) {
      return []
    }

    const resolvedLanguage = options.language?.trim() || this.loader.getLanguage()
    const { Place } = await this.loader.importLibrary('places')
    const maxResultCount = this.clampInteger(
      options.limit,
      GOOGLE_DEFAULT_NEARBY_LIMIT,
      GOOGLE_MIN_RESULT_COUNT,
      GOOGLE_MAX_RESULT_COUNT
    )
    const radius = this.resolveRadius(options.radius, GOOGLE_DEFAULT_NEARBY_RADIUS)
    const trimmedQuery = options.query?.trim()
    const locationCircle: google.maps.CircleLiteral = {
      center: { lat: coordinates.latitude, lng: coordinates.longitude },
      radius
    }

    if (trimmedQuery && isFunction(Place.searchByText)) {
      const response = await Place.searchByText({
        textQuery: trimmedQuery,
        fields: [...GOOGLE_PLACE_FIELDS],
        language: resolvedLanguage,
        maxResultCount,
        locationBias: locationCircle
      })

      return response.places.map(place => new GooglePlace(place, resolvedLanguage))
    }

    const response = await Place.searchNearby({
      fields: [...GOOGLE_PLACE_FIELDS],
      language: resolvedLanguage,
      maxResultCount,
      locationRestriction: locationCircle
    })

    return response.places.map(place => new GooglePlace(place, resolvedLanguage))
  }

  /**
   * Skips redundant English Place Details requests when the place was already loaded in English.
   *
   * Пропускает повторный запрос Place Details на английском, если место уже загружено на английском языке.
   * @param place original place / исходное место
   * @returns place in neutral English locale / место на нейтральном английском языке
   */
  protected async fetchNeutralPlace(place: GooglePlace): Promise<GooglePlace> {
    if (this.isEnglishLanguage(place.getRaw()?.requestedLanguage)) {
      return place
    }

    return super.fetchNeutralPlace(place)
  }

  /** Fetches autocomplete suggestions expanded into full GooglePlace objects / Поиск полных мест */
  protected async fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<GooglePlace[]> {
    if (this.isEmptyLimit(options.limit)) {
      return []
    }

    const resolvedLanguage = options.language?.trim() || this.loader.getLanguage()
    const { AutocompleteSuggestion } = await this.loader.importLibrary('places')
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions(
      this.buildAutocompleteRequest(query, countryCodes, resolvedLanguage, options, type)
    )

    const predictions = suggestions
      .map(suggestion => suggestion.placePrediction)
      .filter((prediction): prediction is google.maps.places.PlacePrediction => Boolean(prediction))
    const targetPredictions = this.applyLimit(predictions, options.limit)

    const places = await Promise.all(
      targetPredictions.map(async (prediction): Promise<GooglePlace> => {
        try {
          const candidatePlace = prediction.toPlace()

          if (resolvedLanguage && !candidatePlace.requestedLanguage) {
            candidatePlace.requestedLanguage = resolvedLanguage
          }

          const place = await fetchGooglePlace(candidatePlace)
          return new GooglePlace(place, resolvedLanguage)
        } catch (error) {
          this.reportError('placeDetails', error)
          return this.createEmptyPlace()
        }
      })
    )

    return places.filter(place => place.hasData())
  }

  /** Converts ISO country code to Google ccTLD region code / Преобразует код страны в ccTLD Google */
  protected toRegionCode(countryCode: string): string {
    const normalizedCode = countryCode.trim().toUpperCase()
    return normalizedCode === 'GB' ? 'uk' : normalizedCode.toLowerCase()
  }

  /** Checks whether a requested limit explicitly disables results / Проверяет, запрещает ли лимит возврат результатов */
  private isEmptyLimit(limit?: number): boolean {
    return limit !== undefined && Number.isFinite(limit) && Math.trunc(limit) <= 0
  }

  /** Checks whether a BCP-47 language tag is English / Проверяет, является ли код языка английским */
  private isEnglishLanguage(language?: string | null): boolean {
    const normalized = language?.trim().toLowerCase()
    return normalized === 'en'
      || Boolean(normalized?.startsWith('en-'))
      || Boolean(normalized?.startsWith('en_'))
  }

  /**
   * Builds a normalized Google AutocompleteRequest shared by autocomplete and place search.
   *
   * Формирует нормализованный запрос Google AutocompleteRequest для автодополнения и поиска мест.
   * @param query search text / текст запроса
   * @param countryCodes country codes to filter by / коды стран для фильтрации
   * @param language resolved response language / язык ответа
   * @param options spatial bias or bounds options / параметры области и радиуса
   * @param type optional semantic place type / необязательный тип объекта
   * @returns Google AutocompleteRequest payload / объект запроса AutocompleteRequest
   */
  private buildAutocompleteRequest(
    query: string,
    countryCodes: readonly string[],
    language: string,
    options: {
      readonly near?: MapCoordinates
      readonly radius?: number
      readonly bounds?: MapBounds
    },
    type?: PlaceType
  ): google.maps.places.AutocompleteRequest {
    const primaryType = type ? GOOGLE_PRIMARY_TYPES[type] : undefined
    const region = this.loader.getRegion().trim()
    const regionCodes = countryCodes
      .map(code => this.toRegionCode(code))
      .filter(Boolean)
      .slice(0, GOOGLE_REGION_CODES_LIMIT)
    const bounds = options.bounds
    const validBounds = bounds && isValidCoordinates(bounds.northeast) && isValidCoordinates(bounds.southwest)
      ? bounds
      : undefined
    const validNear = !validBounds && options.near && isValidCoordinates(options.near)
      ? options.near
      : undefined

    return {
      input: query,
      ...(language && { language }),
      ...(region && { region }),
      ...(regionCodes.length > 0 && { includedRegionCodes: regionCodes }),
      ...(primaryType && { includedPrimaryTypes: [primaryType] }),
      ...(validBounds && {
        locationRestriction: {
          north: validBounds.northeast.latitude,
          east: validBounds.northeast.longitude,
          south: validBounds.southwest.latitude,
          west: validBounds.southwest.longitude
        }
      }),
      ...(validNear && {
        locationBias: {
          center: { lat: validNear.latitude, lng: validNear.longitude },
          radius: this.resolveRadius(options.radius, GOOGLE_DEFAULT_BIAS_RADIUS)
        }
      })
    }
  }

  /** Clamps an optional integer value into an inclusive range / Ограничивает целое число в заданном диапазоне */
  private clampInteger(
    value: number | undefined,
    fallback: number,
    minimum: number,
    maximum: number
  ): number {
    if (value === undefined || !Number.isFinite(value)) {
      return fallback
    }

    return Math.min(maximum, Math.max(minimum, Math.trunc(value)))
  }

  /** Resolves a positive search radius clamped to Google API limits / Нормализует положительный радиус поиска */
  private resolveRadius(radius: number | undefined, fallback: number): number {
    if (radius === undefined || !Number.isFinite(radius) || radius <= 0) {
      return fallback
    }

    return Math.min(GOOGLE_MAX_RADIUS, radius)
  }
}
