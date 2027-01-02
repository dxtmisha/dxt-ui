import {
  PlaceAbstract,
  type MapBounds,
  type MapClickEvent,
  type MapCoordinates,
  type MapMarkerOptions,
  type MapOverlayHandle,
  type MapPlaceData,
  type MapPolylineOptions,
  type MapPolygonOptions,
  type MapCircleOptions,
  type MapTheme,
  type MapType,
  type MapViewAny,
  type MapViewportState,
  type PlaceAutocompleteOptions,
  type PlacesServiceContract,
  type PlaceSuggestion,
  type PlaceType
} from '@dxtmisha/maps'
import type { MapGeolocationContract } from '@dxtmisha/constructor'

/**
 * Concrete PlaceAbstract model backed by deterministic demo MapPlaceData.
 *
 * Конкретная модель PlaceAbstract на базе детерминированных демо-данных MapPlaceData.
 */
export class DemoPlace extends PlaceAbstract<MapPlaceData> {
  protected readId(): string { return this.item?.id ?? '' }
  protected readName(): string { return this.item?.name ?? '' }
  protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
  protected readCountry(): string { return this.item?.country ?? '' }
  protected readCountryCode(): string { return this.item?.countryCode ?? '' }
  protected readRegion(): string { return this.item?.region ?? '' }
  protected readCity(): string { return this.item?.city ?? '' }
  protected override readDistrict(): string { return this.item?.district ?? '' }
  protected override readStreet(): string { return this.item?.street ?? '' }
  protected override readHouseNumber(): string { return this.item?.houseNumber ?? '' }
  protected override readPostalCode(): string { return this.item?.postalCode ?? '' }
  protected readCoordinates(): MapCoordinates | undefined { return this.item?.coordinates }
  protected override readBounds(): MapBounds | undefined { return this.item?.bounds }
  protected override readTypes(): readonly string[] { return this.item?.types ?? [] }
}

/**
 * Extended demo place record with target PlaceType metadata for realistic filtering.
 *
 * Расширенная демо-запись места с метаданными PlaceType для реалистичной фильтрации.
 */
export interface DemoPlaceRecord extends Partial<MapPlaceData> {
  readonly id: string
  readonly placeKind: PlaceType
  readonly name: string
  readonly formattedAddress: string
  readonly country: string
  readonly countryCode: string
  readonly region: string
  readonly city: string
  readonly coordinates: MapCoordinates
  readonly types: readonly string[]
}

function toFullPlaceData(record: DemoPlaceRecord): MapPlaceData {
  return {
    id: record.id,
    name: record.name,
    formattedAddress: record.formattedAddress,
    country: record.country,
    countryCode: record.countryCode,
    region: record.region,
    city: record.city,
    district: record.district ?? '',
    street: record.street ?? '',
    houseNumber: record.houseNumber ?? '',
    postalCode: record.postalCode ?? '',
    coordinates: record.coordinates,
    bounds: record.bounds,
    types: record.types
  }
}

/**
 * Deterministic multilingual place dataset across Vietnam, Russia, China, and global cities.
 * Includes duplicate names across countries to make hidden context prefixes visually verifiable.
 *
 * Детерминированный многоязычный набор мест (Вьетнам, Россия, Китай, мир).
 */
export const DEMO_PLACES: readonly DemoPlaceRecord[] = [
  // Countries
  {
    id: 'country-vn',
    placeKind: 'country',
    name: 'Vietnam',
    formattedAddress: 'Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: '',
    city: '',
    coordinates: { latitude: 16.0544, longitude: 108.2022 },
    types: ['country']
  },
  {
    id: 'country-ru',
    placeKind: 'country',
    name: 'Russia',
    formattedAddress: 'Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: '',
    city: '',
    coordinates: { latitude: 55.7558, longitude: 37.6173 },
    types: ['country']
  },
  {
    id: 'country-cn',
    placeKind: 'country',
    name: 'China',
    formattedAddress: 'China',
    country: 'China',
    countryCode: 'CN',
    region: '',
    city: '',
    coordinates: { latitude: 31.2304, longitude: 121.4737 },
    types: ['country']
  },
  {
    id: 'country-jp',
    placeKind: 'country',
    name: 'Japan',
    formattedAddress: 'Japan',
    country: 'Japan',
    countryCode: 'JP',
    region: '',
    city: '',
    coordinates: { latitude: 35.6762, longitude: 139.6503 },
    types: ['country']
  },

  // Regions
  {
    id: 'region-vn-central',
    placeKind: 'region',
    name: 'Da Nang Municipality',
    formattedAddress: 'Da Nang Municipality, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    coordinates: { latitude: 16.0544, longitude: 108.2022 },
    types: ['administrative_area_level_1']
  },
  {
    id: 'region-ru-moscow',
    placeKind: 'region',
    name: 'Moscow Oblast',
    formattedAddress: 'Moscow Oblast, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    coordinates: { latitude: 55.7558, longitude: 37.6173 },
    types: ['administrative_area_level_1']
  },
  {
    id: 'region-cn-shanghai',
    placeKind: 'region',
    name: 'Shanghai Municipality',
    formattedAddress: 'Shanghai Municipality, China',
    country: 'China',
    countryCode: 'CN',
    region: 'Shanghai Municipality',
    city: 'Shanghai',
    coordinates: { latitude: 31.2304, longitude: 121.4737 },
    types: ['administrative_area_level_1']
  },

  // Cities
  {
    id: 'city-danang',
    placeKind: 'city',
    name: 'Da Nang',
    formattedAddress: 'Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    postalCode: '550000',
    coordinates: { latitude: 16.0544, longitude: 108.2022 },
    types: ['locality']
  },
  {
    id: 'city-hcm',
    placeKind: 'city',
    name: 'Ho Chi Minh City',
    formattedAddress: 'Ho Chi Minh City, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Ho Chi Minh',
    city: 'Ho Chi Minh City',
    postalCode: '700000',
    coordinates: { latitude: 10.7769, longitude: 106.7009 },
    types: ['locality']
  },
  {
    id: 'city-hanoi',
    placeKind: 'city',
    name: 'Hanoi',
    formattedAddress: 'Hanoi, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Hanoi',
    city: 'Hanoi',
    postalCode: '100000',
    coordinates: { latitude: 21.0285, longitude: 105.8542 },
    types: ['locality']
  },
  {
    id: 'city-moscow',
    placeKind: 'city',
    name: 'Moscow',
    formattedAddress: 'Moscow, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    postalCode: '101000',
    coordinates: { latitude: 55.7558, longitude: 37.6173 },
    types: ['locality']
  },
  {
    id: 'city-spb',
    placeKind: 'city',
    name: 'Saint Petersburg',
    formattedAddress: 'Saint Petersburg, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Leningrad Oblast',
    city: 'Saint Petersburg',
    postalCode: '190000',
    coordinates: { latitude: 59.9343, longitude: 30.3351 },
    types: ['locality']
  },
  {
    id: 'city-shanghai',
    placeKind: 'city',
    name: 'Shanghai',
    formattedAddress: 'Shanghai, China',
    country: 'China',
    countryCode: 'CN',
    region: 'Shanghai Municipality',
    city: 'Shanghai',
    postalCode: '200000',
    coordinates: { latitude: 31.2304, longitude: 121.4737 },
    types: ['locality']
  },

  // Districts
  {
    id: 'district-hai-chau',
    placeKind: 'district',
    name: 'Hai Chau',
    formattedAddress: 'Hai Chau, Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    district: 'Hai Chau',
    coordinates: { latitude: 16.0678, longitude: 108.2208 },
    types: ['sublocality']
  },
  {
    id: 'district-d1',
    placeKind: 'district',
    name: 'District 1',
    formattedAddress: 'District 1, Ho Chi Minh City, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Ho Chi Minh',
    city: 'Ho Chi Minh City',
    district: 'District 1',
    coordinates: { latitude: 10.7756, longitude: 106.7019 },
    types: ['sublocality']
  },
  {
    id: 'district-tverskoy',
    placeKind: 'district',
    name: 'Tverskoy',
    formattedAddress: 'Tverskoy, Moscow, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    district: 'Tverskoy',
    coordinates: { latitude: 55.7642, longitude: 37.6056 },
    types: ['sublocality']
  },

  // Streets
  {
    id: 'street-bach-dang',
    placeKind: 'street',
    name: 'Bach Dang',
    formattedAddress: 'Bach Dang, Hai Chau, Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    district: 'Hai Chau',
    street: 'Bach Dang',
    coordinates: { latitude: 16.0678, longitude: 108.2244 },
    types: ['route']
  },
  {
    id: 'street-le-loi',
    placeKind: 'street',
    name: 'Le Loi',
    formattedAddress: 'Le Loi, District 1, Ho Chi Minh City, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Ho Chi Minh',
    city: 'Ho Chi Minh City',
    district: 'District 1',
    street: 'Le Loi',
    coordinates: { latitude: 10.7734, longitude: 106.7005 },
    types: ['route']
  },
  {
    id: 'street-tverskaya',
    placeKind: 'street',
    name: 'Tverskaya Street',
    formattedAddress: 'Tverskaya Street, Tverskoy, Moscow, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    district: 'Tverskoy',
    street: 'Tverskaya Street',
    coordinates: { latitude: 55.7616, longitude: 37.6095 },
    types: ['route']
  },

  // Addresses (including duplicate street name across VN and RU to demonstrate hidden scoping)
  {
    id: 'address-bach-dang-42',
    placeKind: 'address',
    name: '42 Bach Dang',
    formattedAddress: '42 Bach Dang, Hai Chau, Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    district: 'Hai Chau',
    street: 'Bach Dang',
    houseNumber: '42',
    postalCode: '550000',
    coordinates: { latitude: 16.0678, longitude: 108.2244 },
    types: ['street_address']
  },
  {
    id: 'address-central-danang',
    placeKind: 'address',
    name: '10 Central Street (Da Nang)',
    formattedAddress: '10 Central Street, Hai Chau, Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    district: 'Hai Chau',
    street: 'Central Street',
    houseNumber: '10',
    postalCode: '550000',
    coordinates: { latitude: 16.0612, longitude: 108.2190 },
    types: ['street_address']
  },
  {
    id: 'address-central-moscow',
    placeKind: 'address',
    name: '10 Central Street (Moscow)',
    formattedAddress: '10 Central Street, Tverskoy, Moscow, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    district: 'Tverskoy',
    street: 'Central Street',
    houseNumber: '10',
    postalCode: '101000',
    coordinates: { latitude: 55.7601, longitude: 37.6112 },
    types: ['street_address']
  },
  {
    id: 'address-le-loi-12',
    placeKind: 'address',
    name: '12 Le Loi',
    formattedAddress: '12 Le Loi, District 1, Ho Chi Minh City, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Ho Chi Minh',
    city: 'Ho Chi Minh City',
    district: 'District 1',
    street: 'Le Loi',
    houseNumber: '12',
    postalCode: '700000',
    coordinates: { latitude: 10.7734, longitude: 106.7005 },
    types: ['street_address']
  },
  {
    id: 'address-tverskaya-10',
    placeKind: 'address',
    name: '10 Tverskaya Street',
    formattedAddress: '10 Tverskaya Street, Tverskoy, Moscow, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    district: 'Tverskoy',
    street: 'Tverskaya Street',
    houseNumber: '10',
    postalCode: '101000',
    coordinates: { latitude: 55.7616, longitude: 37.6095 },
    types: ['street_address']
  },
  {
    id: 'address-century-88',
    placeKind: 'address',
    name: '88 Century Avenue',
    formattedAddress: '88 Century Avenue, Pudong, Shanghai, China',
    country: 'China',
    countryCode: 'CN',
    region: 'Shanghai Municipality',
    city: 'Shanghai',
    district: 'Pudong',
    street: 'Century Avenue',
    houseNumber: '88',
    postalCode: '200120',
    coordinates: { latitude: 31.2354, longitude: 121.5056 },
    types: ['street_address']
  },

  // Points of Interest
  {
    id: 'poi-dragon-bridge',
    placeKind: 'pointOfInterest',
    name: 'Dragon Bridge',
    formattedAddress: 'Dragon Bridge, Hai Chau, Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang Municipality',
    city: 'Da Nang',
    district: 'Hai Chau',
    street: 'Nguyen Van Linh',
    coordinates: { latitude: 16.0611, longitude: 108.2275 },
    types: ['point_of_interest', 'tourist_attraction']
  },
  {
    id: 'poi-ben-thanh',
    placeKind: 'pointOfInterest',
    name: 'Ben Thanh Market',
    formattedAddress: 'Ben Thanh Market, District 1, Ho Chi Minh City, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Ho Chi Minh',
    city: 'Ho Chi Minh City',
    district: 'District 1',
    street: 'Le Loi',
    coordinates: { latitude: 10.7725, longitude: 106.6980 },
    types: ['point_of_interest']
  },
  {
    id: 'poi-red-square',
    placeKind: 'pointOfInterest',
    name: 'Red Square',
    formattedAddress: 'Red Square, Tverskoy, Moscow, Russia',
    country: 'Russia',
    countryCode: 'RU',
    region: 'Moscow Oblast',
    city: 'Moscow',
    district: 'Tverskoy',
    coordinates: { latitude: 55.7539, longitude: 37.6208 },
    types: ['point_of_interest']
  }
]

/** Scenario mode for deterministic demo places service / Режим работы демо-сервиса мест */
export type DemoPlacesMode = 'normal' | 'delayed' | 'empty' | 'error'

/** Options for creating a deterministic demo PlacesServiceContract / Параметры демо-сервиса мест */
export interface DemoPlacesServiceOptions {
  /** Dynamic mode getter / Геттер текущего режима */
  getMode?: () => DemoPlacesMode
  /** Delay in milliseconds for delayed mode / Задержка в мс для режима delayed */
  delayMs?: number
  /** Callback invoked on every outgoing autocomplete request / Колбэк для логирования серверных запросов */
  onQuery?: (serverQuery: string, options?: PlaceAutocompleteOptions) => void
}

function toSuggestion(record: DemoPlaceRecord): PlaceSuggestion {
  const subtitleParts = [record.district, record.city, record.country]
    .filter((segment): segment is string => Boolean(segment) && segment !== record.name)

  return {
    id: record.id,
    title: record.name,
    subtitle: subtitleParts.join(', '),
    fullText: record.formattedAddress,
    types: record.types
  }
}

function filterDemoPlaces(
  query: string,
  options?: PlaceAutocompleteOptions
): DemoPlaceRecord[] {
  const normalizedTokens = query
    .toLowerCase()
    .split(/[\s,/]+/)
    .filter(token => token.length > 0)

  const candidates = DEMO_PLACES.filter((record) => {
    if (options?.countryCode && record.countryCode.toUpperCase() !== options.countryCode.toUpperCase()) {
      return false
    }

    if (options?.city && record.city && record.city.toLowerCase() !== options.city.toLowerCase()) {
      return false
    }

    if (normalizedTokens.length === 0) {
      return !options?.type || record.placeKind === options.type
    }

    const haystack = [
      record.name,
      record.formattedAddress,
      record.country,
      record.countryCode,
      record.region,
      record.city,
      record.district ?? '',
      record.street ?? '',
      record.houseNumber ?? ''
    ].join(' ').toLowerCase()

    return normalizedTokens.every(token => haystack.includes(token))
  })

  const prioritized = options?.type
    ? [
        ...candidates.filter(record => record.placeKind === options.type),
        ...candidates.filter(record => record.placeKind !== options.type)
      ]
    : candidates

  return options?.limit && options.limit > 0
    ? prioritized.slice(0, options.limit)
    : prioritized
}

/**
 * Creates a deterministic in-memory PlacesServiceContract for visual testing and demos.
 *
 * Создаёт детерминированный сервис мест PlacesServiceContract для визуального тестирования и демо.
 * @param config service configuration / параметры сервиса
 * @returns deterministic PlacesServiceContract / детерминированный PlacesServiceContract
 */
export function createDemoPlacesService(
  config: DemoPlacesServiceOptions = {}
): PlacesServiceContract {
  const findById = (placeId: string): DemoPlaceRecord | undefined =>
    DEMO_PLACES.find(record => record.id === placeId)

  return {
    autocomplete: async (query: string, options?: PlaceAutocompleteOptions): Promise<PlaceSuggestion[]> => {
      config.onQuery?.(query, options)
      const mode = config.getMode?.() ?? 'normal'

      if (mode === 'delayed') {
        await new Promise(resolve => setTimeout(resolve, config.delayMs ?? 700))
      }

      if (mode === 'error') {
        throw new Error('Places provider temporarily unavailable (simulated 503)')
      }

      if (mode === 'empty') {
        return []
      }

      return filterDemoPlaces(query, options).map(toSuggestion)
    },
    getPlaceById: async (placeId: string) => {
      const record = findById(placeId) ?? DEMO_PLACES[0]
      return new DemoPlace(toFullPlaceData(record))
    },
    geocode: async (address: string) => {
      const matches = filterDemoPlaces(address)
      return matches[0]?.coordinates
    },
    reverseGeocode: async () => new DemoPlace(toFullPlaceData(DEMO_PLACES.find(record => record.id === 'address-bach-dang-42')!)),
    searchAddresses: async (query: string) => filterDemoPlaces(query, { type: 'address' }).map(record => record.formattedAddress),
    searchCities: async (query: string) => filterDemoPlaces(query, { type: 'city' }).map(record => record.city),
    searchCountries: async (query: string) => filterDemoPlaces(query, { type: 'country' }).map(record => record.country),
    searchNearby: async () => DEMO_PLACES.filter(record => record.placeKind === 'pointOfInterest').map(record => new DemoPlace(toFullPlaceData(record))),
    searchPlaces: async (query: string) => filterDemoPlaces(query).map(record => new DemoPlace(toFullPlaceData(record))),
    searchRegions: async (query: string) => filterDemoPlaces(query, { type: 'region' }).map(record => record.region)
  }
}

/** Pending manual autocomplete operation for testing out-of-order responses / Ожидающий запрос для тестирования гонки ответов */
export interface DemoPendingRaceRequest {
  readonly id: number
  readonly serverQuery: string
  readonly resolve: () => void
  readonly reject: () => void
}

/**
 * Creates a PlacesServiceContract that queues autocomplete requests for manual out-of-order release.
 *
 * Создаёт сервис мест, ставящий запросы в ручную очередь для воспроизведения гонки ответов.
 * @param onQueueChange callback notified whenever pending queue changes / колбэк при изменении очереди
 * @returns places service and clear helper / сервис мест и функция сброса
 */
export function createRaceDemoPlacesService(
  onQueueChange: (requests: readonly DemoPendingRaceRequest[]) => void
): { service: PlacesServiceContract, clear: () => void } {
  let sequence = 0
  let pending: DemoPendingRaceRequest[] = []

  const notify = () => {
    onQueueChange([...pending])
  }

  const removeRequest = (requestId: number) => {
    pending = pending.filter(item => item.id !== requestId)
    notify()
  }

  const service: PlacesServiceContract = {
    ...createDemoPlacesService(),
    autocomplete: (query: string, options?: PlaceAutocompleteOptions) => {
      const requestId = ++sequence
      const matchingSuggestions = filterDemoPlaces(query, options).map(toSuggestion)

      return new Promise<PlaceSuggestion[]>((resolvePromise, rejectPromise) => {
        const entry: DemoPendingRaceRequest = {
          id: requestId,
          serverQuery: query,
          resolve: () => {
            removeRequest(requestId)
            resolvePromise(matchingSuggestions)
          },
          reject: () => {
            removeRequest(requestId)
            rejectPromise(new Error(`Simulated rejection for request #${requestId}`))
          }
        }
        pending = [...pending, entry]
        notify()
      })
    }
  }

  return {
    service,
    clear: () => {
      pending = []
      notify()
    }
  }
}

/** Scenario mode for deterministic demo geolocation / Режим работы демо-геолокации */
export type DemoGeolocationMode = 'success' | 'coordinatesOnly' | 'delayed' | 'denied'

/**
 * Creates a deterministic MapGeolocationContract for InputAddress, Map, and MapControlGeolocation demos.
 *
 * Создаёт детерминированный сервис геолокации для демо InputAddress, Map и MapControlGeolocation.
 * @param getMode dynamic scenario getter / геттер активного режима
 * @param placeId optional target record id from DEMO_PLACES / идентификатор целевой записи из DEMO_PLACES
 * @returns deterministic MapGeolocationContract / детерминированный сервис геолокации
 */
export function createDemoGeolocation(
  getMode: () => DemoGeolocationMode = () => 'success',
  placeId: string = 'address-bach-dang-42'
): MapGeolocationContract {
  const targetRecord = DEMO_PLACES.find(record => record.id === placeId) ?? DEMO_PLACES[0]

  const runDelayIfNeeded = async (mode: DemoGeolocationMode): Promise<void> => {
    if (mode === 'delayed') {
      await new Promise(resolve => setTimeout(resolve, 650))
    }
  }

  return {
    getCoordinates: async () => {
      const mode = getMode()
      await runDelayIfNeeded(mode)

      if (mode === 'denied') {
        throw new Error('Geolocation permission denied by user')
      }

      return targetRecord.coordinates
    },
    getPlace: async () => {
      const mode = getMode()
      await runDelayIfNeeded(mode)

      if (mode === 'denied') {
        throw new Error('Geolocation permission denied by user')
      }

      if (mode === 'coordinatesOnly') {
        return undefined
      }

      return new DemoPlace(toFullPlaceData(targetRecord))
    }
  }
}

interface InternalMarker {
  id: string
  position: MapCoordinates
  title?: string
  description?: string
  label?: string
  color?: string
  draggable: boolean
  popupOpen: boolean
  onClick?: () => void
  onDragEnd?: (coordinates: MapCoordinates) => void
}

interface InternalOverlay {
  id: string
  kind: 'polyline' | 'polygon' | 'circle'
  points?: readonly MapCoordinates[]
  center?: MapCoordinates
  radius?: number
  strokeColor: string
  strokeWeight: number
  fillColor?: string
  fillOpacity?: number
  dashed?: boolean
}

/** Options for creating the interactive visual mock MapView / Параметры интерактивного визуального мока MapView */
export interface DemoMapViewOptions {
  readonly initialCenter?: MapCoordinates
  readonly initialZoom?: number
  readonly initialMapType?: MapType
  readonly providerLabel?: string
  readonly theme?: MapTheme
  readonly shouldFailRender?: () => boolean
}

const LAYER_STYLES: Record<MapType, { background: string, grid: string, accent: string, text: string }> = {
  roadmap: {
    background: 'linear-gradient(135deg, #eef2f7 0%, #e2e8f0 100%)',
    grid: 'rgba(71, 85, 105, 0.14)',
    accent: '#2563eb',
    text: '#0f172a'
  },
  satellite: {
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #1e3a2f 100%)',
    grid: 'rgba(148, 163, 184, 0.16)',
    accent: '#38bdf8',
    text: '#f8fafc'
  },
  hybrid: {
    background: 'linear-gradient(135deg, #172554 0%, #1e293b 55%, #14532d 100%)',
    grid: 'rgba(251, 191, 36, 0.22)',
    accent: '#f59e0b',
    text: '#f8fafc'
  },
  terrain: {
    background: 'linear-gradient(135deg, #ecfccb 0%, #d9f99d 45%, #fde68a 100%)',
    grid: 'rgba(63, 98, 18, 0.16)',
    accent: '#15803d',
    text: '#14532d'
  }
}

/**
 * Creates a fully interactive visual DOM/SVG mock MapViewAny that renders grid, layers,
 * clickable/nudgeable markers with popups, SVG polylines/polygons/circles, and canvas click handling
 * without requiring external map provider API keys.
 *
 * Создаёт полноценный интерактивный визуальный мок MapViewAny на DOM/SVG без внешних API-ключей.
 * @param options initial map viewport and behavior options / начальные параметры карты
 * @returns interactive MapViewAny compatible instance / интерактивный экземпляр MapViewAny
 */
export function createDemoMapView(options: DemoMapViewOptions = {}): MapViewAny {
  let hostElement: HTMLElement | undefined
  let ready = false
  let currentCenter: MapCoordinates = {
    latitude: options.initialCenter?.latitude ?? 16.0544,
    longitude: options.initialCenter?.longitude ?? 108.2022
  }
  let currentZoom = options.initialZoom ?? 13
  let currentMapType: MapType = options.initialMapType ?? 'roadmap'

  const markers = new Map<string, InternalMarker>()
  const overlays = new Map<string, InternalOverlay>()
  const clickListeners = new Set<(event: MapClickEvent) => void>()
  const moveEndListeners = new Set<(state: MapViewportState) => void>()
  const zoomChangeListeners = new Set<(zoom: number) => void>()

  const getDegreesSpan = (): number => 360 / Math.pow(2, Math.max(1, currentZoom) + 1)

  const computeBounds = (): MapBounds => {
    const halfSpan = getDegreesSpan() / 2
    return {
      northeast: {
        latitude: Math.min(85, currentCenter.latitude + halfSpan),
        longitude: currentCenter.longitude + halfSpan * 1.5
      },
      southwest: {
        latitude: Math.max(-85, currentCenter.latitude - halfSpan),
        longitude: currentCenter.longitude - halfSpan * 1.5
      }
    }
  }

  const projectToPercent = (coordinates: MapCoordinates): { left: number, top: number } => {
    const span = getDegreesSpan()
    const horizontalRatio = (coordinates.longitude - currentCenter.longitude) / (span * 1.5)
    const verticalRatio = (currentCenter.latitude - coordinates.latitude) / span

    return {
      left: 50 + horizontalRatio * 50,
      top: 50 + verticalRatio * 50
    }
  }

  const emitViewport = (): void => {
    const state: MapViewportState = {
      center: { ...currentCenter },
      zoom: currentZoom,
      bounds: computeBounds()
    }
    moveEndListeners.forEach(listener => listener(state))
  }

  const emitZoom = (): void => {
    zoomChangeListeners.forEach(listener => listener(currentZoom))
    emitViewport()
  }

  const paint = (): void => {
    if (!hostElement || typeof document === 'undefined') {
      return
    }

    const themePalette = LAYER_STYLES[currentMapType]
    hostElement.replaceChildren()

    const canvas = document.createElement('div')
    canvas.dataset.demoMapCanvas = 'true'
    canvas.dataset.mapType = currentMapType
    canvas.dataset.zoom = String(currentZoom)
    canvas.style.position = 'relative'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.overflow = 'hidden'
    canvas.style.background = themePalette.background
    canvas.style.backgroundImage = `${themePalette.background}`
    canvas.style.cursor = 'crosshair'
    canvas.style.userSelect = 'none'

    // Coordinate grid overlay
    const grid = document.createElement('div')
    grid.style.position = 'absolute'
    grid.style.inset = '0'
    grid.style.pointerEvents = 'none'
    grid.style.backgroundImage = `linear-gradient(to right, ${themePalette.grid} 1px, transparent 1px), linear-gradient(to bottom, ${themePalette.grid} 1px, transparent 1px)`
    const tileStep = Math.max(24, Math.min(80, 16 + currentZoom * 3))
    grid.style.backgroundSize = `${tileStep}px ${tileStep}px`
    canvas.appendChild(grid)

    // SVG overlays layer
    const svgNamespace = 'http://www.w3.org/2000/svg'
    const svgLayer = document.createElementNS(svgNamespace, 'svg')
    svgLayer.setAttribute('viewBox', '0 0 100 100')
    svgLayer.setAttribute('preserveAspectRatio', 'none')
    svgLayer.style.position = 'absolute'
    svgLayer.style.inset = '0'
    svgLayer.style.width = '100%'
    svgLayer.style.height = '100%'
    svgLayer.style.pointerEvents = 'none'

    for (const overlay of overlays.values()) {
      if (overlay.kind === 'polyline' && overlay.points && overlay.points.length >= 2) {
        const polyline = document.createElementNS(svgNamespace, 'polyline')
        const pointsAttribute = overlay.points
          .map((point) => {
            const projected = projectToPercent(point)
            return `${projected.left.toFixed(2)},${projected.top.toFixed(2)}`
          })
          .join(' ')
        polyline.setAttribute('points', pointsAttribute)
        polyline.setAttribute('fill', 'none')
        polyline.setAttribute('stroke', overlay.strokeColor)
        polyline.setAttribute('stroke-width', String(Math.max(0.8, overlay.strokeWeight * 0.45)))
        if (overlay.dashed) {
          polyline.setAttribute('stroke-dasharray', '2.5 1.8')
        }
        svgLayer.appendChild(polyline)
      } else if (overlay.kind === 'polygon' && overlay.points && overlay.points.length >= 3) {
        const polygon = document.createElementNS(svgNamespace, 'polygon')
        const pointsAttribute = overlay.points
          .map((point) => {
            const projected = projectToPercent(point)
            return `${projected.left.toFixed(2)},${projected.top.toFixed(2)}`
          })
          .join(' ')
        polygon.setAttribute('points', pointsAttribute)
        polygon.setAttribute('stroke', overlay.strokeColor)
        polygon.setAttribute('stroke-width', String(Math.max(0.6, overlay.strokeWeight * 0.35)))
        polygon.setAttribute('fill', overlay.fillColor ?? overlay.strokeColor)
        polygon.setAttribute('fill-opacity', String(overlay.fillOpacity ?? 0.22))
        svgLayer.appendChild(polygon)
      } else if (overlay.kind === 'circle' && overlay.center && overlay.radius) {
        const projected = projectToPercent(overlay.center)
        const metersPerPercent = (getDegreesSpan() * 111320) / 100
        const radiusPercent = Math.max(3, Math.min(42, overlay.radius / Math.max(1, metersPerPercent)))
        const circle = document.createElementNS(svgNamespace, 'circle')
        circle.setAttribute('cx', projected.left.toFixed(2))
        circle.setAttribute('cy', projected.top.toFixed(2))
        circle.setAttribute('r', radiusPercent.toFixed(2))
        circle.setAttribute('stroke', overlay.strokeColor)
        circle.setAttribute('stroke-width', String(Math.max(0.6, overlay.strokeWeight * 0.35)))
        circle.setAttribute('fill', overlay.fillColor ?? overlay.strokeColor)
        circle.setAttribute('fill-opacity', String(overlay.fillOpacity ?? 0.18))
        svgLayer.appendChild(circle)
      }
    }
    canvas.appendChild(svgLayer)

    // Center crosshair indicator
    const crosshair = document.createElement('div')
    crosshair.style.position = 'absolute'
    crosshair.style.left = '50%'
    crosshair.style.top = '50%'
    crosshair.style.width = '12px'
    crosshair.style.height = '12px'
    crosshair.style.transform = 'translate(-50%, -50%)'
    crosshair.style.borderRadius = '999px'
    crosshair.style.border = `2px solid ${themePalette.accent}`
    crosshair.style.opacity = '0.5'
    crosshair.style.pointerEvents = 'none'
    canvas.appendChild(crosshair)

    // Markers layer
    for (const marker of markers.values()) {
      const projected = projectToPercent(marker.position)
      const wrapper = document.createElement('div')
      wrapper.dataset.demoMarkerId = marker.id
      wrapper.style.position = 'absolute'
      wrapper.style.left = `${Math.max(6, Math.min(94, projected.left))}%`
      wrapper.style.top = `${Math.max(10, Math.min(90, projected.top))}%`
      wrapper.style.transform = 'translate(-50%, -100%)'
      wrapper.style.display = 'flex'
      wrapper.style.flexDirection = 'column'
      wrapper.style.alignItems = 'center'
      wrapper.style.gap = '4px'
      wrapper.style.zIndex = '2'

      if (marker.popupOpen && (marker.title || marker.description)) {
        const popup = document.createElement('div')
        popup.style.padding = '6px 10px'
        popup.style.borderRadius = '8px'
        popup.style.background = 'rgba(15, 23, 42, 0.92)'
        popup.style.color = '#f8fafc'
        popup.style.fontSize = '11px'
        popup.style.lineHeight = '1.35'
        popup.style.whiteSpace = 'nowrap'
        popup.style.boxShadow = '0 4px 12px rgba(0,0,0,0.25)'
        popup.textContent = marker.description
          ? `${marker.title ?? marker.id}: ${marker.description}`
          : (marker.title ?? marker.id)
        wrapper.appendChild(popup)
      }

      const pinRow = document.createElement('div')
      pinRow.style.display = 'inline-flex'
      pinRow.style.alignItems = 'center'
      pinRow.style.gap = '4px'

      const pinButton = document.createElement('button')
      pinButton.type = 'button'
      pinButton.title = marker.title ?? marker.id
      pinButton.style.border = '2px solid #ffffff'
      pinButton.style.borderRadius = '999px'
      pinButton.style.padding = '3px 9px'
      pinButton.style.background = marker.color ?? themePalette.accent
      pinButton.style.color = '#ffffff'
      pinButton.style.fontSize = '11px'
      pinButton.style.fontWeight = '600'
      pinButton.style.cursor = 'pointer'
      pinButton.style.boxShadow = '0 2px 8px rgba(0,0,0,0.28)'
      pinButton.textContent = marker.label ?? marker.title ?? marker.id
      pinButton.addEventListener('click', (domEvent) => {
        domEvent.stopPropagation()
        marker.popupOpen = !marker.popupOpen
        marker.onClick?.()
        paint()
      })
      pinRow.appendChild(pinButton)

      if (marker.draggable) {
        const dragButton = document.createElement('button')
        dragButton.type = 'button'
        dragButton.title = `Simulate drag for ${marker.title ?? marker.id}`
        dragButton.style.border = '1px solid rgba(255,255,255,0.8)'
        dragButton.style.borderRadius = '999px'
        dragButton.style.padding = '2px 6px'
        dragButton.style.background = '#0f172a'
        dragButton.style.color = '#ffffff'
        dragButton.style.fontSize = '10px'
        dragButton.style.cursor = 'grab'
        dragButton.textContent = 'Drag'
        dragButton.addEventListener('click', (domEvent) => {
          domEvent.stopPropagation()
          const nextPosition: MapCoordinates = {
            latitude: Number((marker.position.latitude + 0.0035).toFixed(4)),
            longitude: Number((marker.position.longitude + 0.0045).toFixed(4))
          }
          marker.position = nextPosition
          marker.onDragEnd?.(nextPosition)
          paint()
        })
        pinRow.appendChild(dragButton)
      }

      wrapper.appendChild(pinRow)
      canvas.appendChild(wrapper)
    }

    // Telemetry strip (non-interactive)
    const hud = document.createElement('div')
    hud.style.position = 'absolute'
    hud.style.left = '50%'
    hud.style.bottom = '8px'
    hud.style.transform = 'translateX(-50%)'
    hud.style.padding = '3px 10px'
    hud.style.borderRadius = '999px'
    hud.style.background = 'rgba(15, 23, 42, 0.72)'
    hud.style.color = '#f8fafc'
    hud.style.fontSize = '11px'
    hud.style.fontFamily = 'monospace'
    hud.style.pointerEvents = 'none'
    hud.style.whiteSpace = 'nowrap'
    const label = options.providerLabel ?? 'DemoMapView'
    hud.textContent = `${label} · ${currentMapType} · z=${currentZoom} · ${currentCenter.latitude.toFixed(4)}, ${currentCenter.longitude.toFixed(4)} · pins:${markers.size} · layers:${overlays.size}`
    canvas.appendChild(hud)

    // Canvas click translates pixel offset to geographic coordinates
    canvas.addEventListener('click', (domEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) {
        return
      }
      const relativeX = (domEvent.clientX - rect.left) / rect.width - 0.5
      const relativeY = (domEvent.clientY - rect.top) / rect.height - 0.5
      const span = getDegreesSpan()
      const clickedCoordinates: MapCoordinates = {
        latitude: Number((currentCenter.latitude - relativeY * span).toFixed(4)),
        longitude: Number((currentCenter.longitude + relativeX * span * 1.5).toFixed(4))
      }
      clickListeners.forEach(listener => listener({ coordinates: clickedCoordinates }))
    })

    hostElement.appendChild(canvas)
  }

  const view = {
    getElement: () => hostElement,
    setElement: async (element: HTMLElement) => {
      hostElement = element
      if (ready) {
        paint()
      }
    },
    isReady: () => ready,
    render: async () => {
      if (options.shouldFailRender?.()) {
        throw new Error('Simulated map provider initialization error')
      }
      ready = true
      paint()
    },
    destroy: () => {
      ready = false
      markers.clear()
      overlays.clear()
      if (hostElement) {
        hostElement.replaceChildren()
      }
    },
    resize: () => {
      if (ready) {
        paint()
      }
    },
    getCenter: () => ({ ...currentCenter }),
    setCenter: (nextCenter: MapCoordinates) => {
      currentCenter = { ...nextCenter }
      paint()
    },
    getZoomNumber: () => currentZoom,
    setZoom: (nextZoom: number) => {
      currentZoom = Number(nextZoom)
      paint()
    },
    zoomIn: (step: number = 1) => {
      currentZoom += step
      paint()
      emitZoom()
    },
    zoomOut: (step: number = 1) => {
      currentZoom -= step
      paint()
      emitZoom()
    },
    getMapType: () => currentMapType,
    setMapType: (nextMapType: MapType) => {
      currentMapType = nextMapType
      paint()
    },
    getBounds: () => computeBounds(),
    flyTo: (nextCenter: MapCoordinates, nextZoom?: number) => {
      currentCenter = { ...nextCenter }
      if (nextZoom !== undefined) {
        currentZoom = Number(nextZoom)
      }
      paint()
      emitViewport()
    },
    panTo: (nextCenter: MapCoordinates) => {
      currentCenter = { ...nextCenter }
      paint()
      emitViewport()
    },
    fitBounds: (target: MapBounds | readonly MapCoordinates[]) => {
      if (Array.isArray(target) && target.length > 0) {
        const sumLatitude = target.reduce((total, point) => total + point.latitude, 0)
        const sumLongitude = target.reduce((total, point) => total + point.longitude, 0)
        currentCenter = {
          latitude: sumLatitude / target.length,
          longitude: sumLongitude / target.length
        }
        currentZoom = 12
        paint()
        emitViewport()
      } else if (!Array.isArray(target)) {
        const boundsTarget = target as MapBounds
        currentCenter = {
          latitude: (boundsTarget.northeast.latitude + boundsTarget.southwest.latitude) / 2,
          longitude: (boundsTarget.northeast.longitude + boundsTarget.southwest.longitude) / 2
        }
        paint()
        emitViewport()
      }
    },
    fitMarkers: () => {
      const positions = Array.from(markers.values()).map(item => item.position)
      if (positions.length > 0) {
        const sumLatitude = positions.reduce((total, point) => total + point.latitude, 0)
        const sumLongitude = positions.reduce((total, point) => total + point.longitude, 0)
        currentCenter = {
          latitude: sumLatitude / positions.length,
          longitude: sumLongitude / positions.length
        }
        currentZoom = positions.length > 1 ? 12 : 14
        paint()
        emitViewport()
      }
    },
    onClick: (listener: (event: MapClickEvent) => void) => {
      clickListeners.add(listener)
      return () => {
        clickListeners.delete(listener)
      }
    },
    onMoveEnd: (listener: (state: MapViewportState) => void) => {
      moveEndListeners.add(listener)
      return () => {
        moveEndListeners.delete(listener)
      }
    },
    onZoomChange: (listener: (zoom: number) => void) => {
      zoomChangeListeners.add(listener)
      return () => {
        zoomChangeListeners.delete(listener)
      }
    },
    addMarker: async (position: MapCoordinates, markerOptions?: MapMarkerOptions) => {
      const identifier = markerOptions?.id ?? `marker-${markers.size + 1}`
      markers.set(identifier, {
        id: identifier,
        position: { ...position },
        title: markerOptions?.title,
        description: markerOptions?.description,
        label: markerOptions?.label,
        color: markerOptions?.color,
        draggable: Boolean(markerOptions?.draggable),
        popupOpen: false,
        onClick: markerOptions?.onClick,
        onDragEnd: markerOptions?.onDragEnd
      })
      paint()
      return identifier
    },
    getMarker: (identifier: string) => {
      const existing = markers.get(identifier)
      if (!existing) {
        return undefined
      }
      return {
        openPopup: () => {
          existing.popupOpen = true
          paint()
        }
      }
    },
    updateMarker: (identifier: string, update: { position?: MapCoordinates, draggable?: boolean }) => {
      const existing = markers.get(identifier)
      if (!existing) {
        return
      }
      if (update.position) {
        existing.position = { ...update.position }
      }
      if (update.draggable !== undefined) {
        existing.draggable = update.draggable
      }
      paint()
    },
    removeMarker: (identifier: string) => {
      markers.delete(identifier)
      paint()
    },
    addPolyline: (points: readonly MapCoordinates[], polylineOptions?: MapPolylineOptions): MapOverlayHandle => {
      const identifier = polylineOptions?.id ?? `polyline-${overlays.size + 1}`
      overlays.set(identifier, {
        id: identifier,
        kind: 'polyline',
        points: [...points],
        strokeColor: polylineOptions?.color ?? '#2563eb',
        strokeWeight: polylineOptions?.weight ?? 3,
        dashed: polylineOptions?.dashed
      })
      paint()
      return {
        id: identifier,
        remove: () => {
          overlays.delete(identifier)
          paint()
        }
      }
    },
    addPolygon: (points: readonly MapCoordinates[], polygonOptions?: MapPolygonOptions): MapOverlayHandle => {
      const identifier = polygonOptions?.id ?? `polygon-${overlays.size + 1}`
      overlays.set(identifier, {
        id: identifier,
        kind: 'polygon',
        points: [...points],
        strokeColor: polygonOptions?.strokeColor ?? '#16a34a',
        strokeWeight: polygonOptions?.strokeWeight ?? 2,
        fillColor: polygonOptions?.fillColor ?? '#22c55e',
        fillOpacity: polygonOptions?.fillOpacity ?? 0.22
      })
      paint()
      return {
        id: identifier,
        remove: () => {
          overlays.delete(identifier)
          paint()
        }
      }
    },
    addCircle: (center: MapCoordinates, radius: number, circleOptions?: MapCircleOptions): MapOverlayHandle => {
      const identifier = circleOptions?.id ?? `circle-${overlays.size + 1}`
      overlays.set(identifier, {
        id: identifier,
        kind: 'circle',
        center: { ...center },
        radius,
        strokeColor: circleOptions?.strokeColor ?? '#7c3aed',
        strokeWeight: circleOptions?.strokeWeight ?? 2,
        fillColor: circleOptions?.fillColor ?? '#8b5cf6',
        fillOpacity: circleOptions?.fillOpacity ?? 0.18
      })
      paint()
      return {
        id: identifier,
        remove: () => {
          overlays.delete(identifier)
          paint()
        }
      }
    }
  }

  return view as unknown as MapViewAny
}
