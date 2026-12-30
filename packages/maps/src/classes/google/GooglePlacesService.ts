/// <reference types="google.maps" />

import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { PlacesServiceAbstract } from '../abstract/PlacesServiceAbstract'
import { GooglePlace } from './GooglePlace'
import { fetchGooglePlace } from '../../functions/fetchGooglePlace'
import type { GoogleMapLoader } from './GoogleMapLoader'
import type { PlaceRules } from '../abstract/PlaceRules'
import type {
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

/** Geocoding result types skipped during reverse geocoding / Типы результатов, пропускаемые при обратном геокодировании */
const GOOGLE_SKIPPED_RESULT_TYPES = ['plus_code', 'premise']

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
    rules?: PlaceRules<google.maps.places.Place, GooglePlace>,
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
    const { AutocompleteSuggestion } = await this.loader.importLibrary('places')
    const primaryType = options.type ? GOOGLE_PRIMARY_TYPES[options.type] : undefined
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input: query,
      language: options.language ?? this.loader.getLanguage(),
      region: this.loader.getRegion(),
      ...(countryCodes.length > 0 && {
        includedRegionCodes: countryCodes
          .slice(0, GOOGLE_REGION_CODES_LIMIT)
          .map(code => this.toRegionCode(code))
      }),
      ...(primaryType && { includedPrimaryTypes: [primaryType] }),
      ...(options.near && {
        locationBias: {
          center: { lat: options.near.latitude, lng: options.near.longitude },
          radius: options.radius ?? 5000
        }
      })
    })

    const mapped: PlaceSuggestion[] = []

    for (const suggestion of suggestions) {
      const prediction = suggestion.placePrediction

      if (!prediction) {
        continue
      }

      const title = prediction.mainText?.text ?? prediction.text.text
      const subtitle = prediction.secondaryText?.text ?? ''

      mapped.push({
        id: prediction.placeId,
        title,
        subtitle,
        fullText: prediction.text.text,
        types: prediction.types
      })
    }

    return mapped
  }

  /** Reverse geocodes coordinates using Google Geocoder + Place Details / Обратное геокодирование */
  protected async fetchByCoordinates(
    coordinates: MapCoordinates,
    language?: string
  ): Promise<GooglePlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
    const { Geocoder } = await this.loader.importLibrary('geocoding')
    const { results } = await new Geocoder().geocode({
      location: { lat: coordinates.latitude, lng: coordinates.longitude },
      language: resolvedLanguage
    })
    const match = results.find(
      item => !item.types.some(type => GOOGLE_SKIPPED_RESULT_TYPES.includes(type))
    )

    if (!match) {
      return this.createEmptyPlace()
    }

    return this.fetchById(match.place_id, resolvedLanguage)
  }

  /** Loads Google Place details by ID / Загружает детали места Google по идентификатору */
  protected async fetchById(placeId: string, language?: string): Promise<GooglePlace> {
    const resolvedLanguage = language ?? this.loader.getLanguage()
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
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const { Place } = await this.loader.importLibrary('places')

    const response = await Place.searchNearby({
      fields: ['id', 'displayName', 'formattedAddress', 'addressComponents', 'location', 'viewport', 'types'],
      language: resolvedLanguage,
      maxResultCount: options.limit ?? 10,
      locationRestriction: {
        center: { lat: coordinates.latitude, lng: coordinates.longitude },
        radius: options.radius ?? 1000
      }
    })

    return response.places.map(place => new GooglePlace(place, resolvedLanguage))
  }

  /** Fetches autocomplete suggestions expanded into full GooglePlace objects / Поиск полных мест */
  protected async fetchPlaces(
    query: string,
    countryCodes: readonly string[],
    options: PlaceSearchOptions | PlaceAddressSearchOptions,
    type?: PlaceType
  ): Promise<GooglePlace[]> {
    const resolvedLanguage = options.language ?? this.loader.getLanguage()
    const { AutocompleteSuggestion } = await this.loader.importLibrary('places')
    const primaryType = type ? GOOGLE_PRIMARY_TYPES[type] : undefined
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input: query,
      language: resolvedLanguage,
      region: this.loader.getRegion(),
      ...(countryCodes.length > 0 && {
        includedRegionCodes: countryCodes
          .slice(0, GOOGLE_REGION_CODES_LIMIT)
          .map(code => this.toRegionCode(code))
      }),
      ...(primaryType && { includedPrimaryTypes: [primaryType] }),
      ...(options.near && {
        locationBias: {
          center: { lat: options.near.latitude, lng: options.near.longitude },
          radius: options.radius ?? 5000
        }
      })
    })

    const places = await Promise.all(
      suggestions.map(async (suggestion): Promise<GooglePlace> => {
        const prediction = suggestion.placePrediction

        if (!prediction) {
          return this.createEmptyPlace()
        }

        try {
          const place = await fetchGooglePlace(prediction.toPlace())
          return new GooglePlace(place, resolvedLanguage)
        } catch (error) {
          this.errorCenter.on({ group: 'maps', code: 'placeDetails', details: error })
          return this.createEmptyPlace()
        }
      })
    )

    return places.filter(place => place.hasData())
  }

  /** Converts ISO country code to Google ccTLD region code / Преобразует код страны в ccTLD Google */
  protected toRegionCode(countryCode: string): string {
    return countryCode === 'GB' ? 'uk' : countryCode.toLowerCase()
  }
}
