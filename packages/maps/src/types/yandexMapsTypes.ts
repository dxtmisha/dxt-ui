import type { MapLoaderOptions } from './mapsTypes'

/** Loader options for Yandex Maps JS API v3, Geocoder and Geosuggest / Параметры загрузчика Yandex Maps v3, Geocoder и Geosuggest */
export interface YandexMapLoaderOptions extends MapLoaderOptions {
  /** Yandex Maps API key / Ключ API Яндекс Карт */
  readonly apiKey: string
  /** Optional separate API key for HTTP Geocoder / Отдельный ключ для HTTP Геокодера */
  readonly geocoderApiKey?: string
  /** Optional separate API key for Geosuggest / Отдельный ключ для Геосаджеста */
  readonly suggestApiKey?: string
  /** Optional Geocoder base URL / Необязательный базовый URL Геокодера */
  readonly geocoderUrl?: string
  /** Optional Geosuggest base URL / Необязательный базовый URL Геосаджеста */
  readonly suggestUrl?: string
}

/** Minimal Yandex Maps v3 instance / Минимальный интерфейс карты Yandex Maps v3 */
export interface YandexMapInstance {
  readonly center: readonly [number, number]
  readonly zoom: number
  readonly bounds?: readonly [readonly [number, number], readonly [number, number]]
  setLocation: (location: Record<string, unknown>) => void
  addChild: (child: unknown) => void
  removeChild: (child: unknown) => void
  update: (options: Record<string, unknown>) => void
  destroy: () => void
}

/** Minimal Yandex Maps v3 marker instance / Минимальный интерфейс метки Yandex Maps v3 */
export interface YandexMarkerInstance {
  update: (props: Record<string, unknown>) => void
}

/** Minimal Yandex Maps v3 SDK namespace / Минимальное пространство имён SDK Yandex Maps v3 */
export interface YandexMapsSdk {
  ready: Promise<void>
  YMap: new (element: HTMLElement, options: Record<string, unknown>) => YandexMapInstance
  YMapDefaultSchemeLayer: new (options?: Record<string, unknown>) => unknown
  YMapDefaultFeaturesLayer: new (options?: Record<string, unknown>) => unknown
  YMapMarker: new (props: Record<string, unknown>, element: HTMLElement) => YandexMarkerInstance
  YMapListener: new (props: Record<string, unknown>) => unknown
  YMapFeature: new (props: Record<string, unknown>) => unknown
  YMapControls?: new (props: Record<string, unknown>) => {
    addChild: (child: unknown) => unknown
  }
}

/** Address component returned by Yandex Geocoder / Компонент адреса от Яндекс Геокодера */
export interface YandexAddressComponent {
  readonly kind?: string
  readonly name?: string
}

/** Raw GeoObject returned by Yandex Geocoder 1.x / Сырой GeoObject от Яндекс Геокодера 1.x */
export interface YandexGeoObject {
  readonly name?: string
  readonly description?: string
  readonly uri?: string
  readonly Point?: {
    readonly pos?: string
  }
  readonly boundedBy?: {
    readonly Envelope?: {
      readonly lowerCorner?: string
      readonly upperCorner?: string
    }
  }
  readonly metaDataProperty?: {
    readonly GeocoderMetaData?: {
      readonly id?: string
      readonly kind?: string
      readonly text?: string
      readonly Address?: {
        readonly country_code?: string
        readonly formatted?: string
        readonly postal_code?: string
        readonly Components?: readonly YandexAddressComponent[]
      }
    }
  }
}

/** Envelope returned by Yandex Geocoder 1.x / Ответ Яндекс Геокодера 1.x */
export interface YandexGeocoderResponse {
  readonly response?: {
    readonly GeoObjectCollection?: {
      readonly featureMember?: readonly {
        readonly GeoObject?: YandexGeoObject
      }[]
    }
  }
}

/** Suggestion result item from Yandex Geosuggest v1 / Элемент ответа Яндекс Геосаджеста v1 */
export interface YandexSuggestResult {
  readonly title?: { readonly text?: string }
  readonly subtitle?: { readonly text?: string }
  readonly tags?: readonly string[]
  readonly uri?: string
  readonly address?: {
    readonly formatted_address?: string
    readonly component?: readonly {
      readonly name?: string
      readonly kind?: readonly string[]
    }[]
  }
}

/** Envelope returned by Yandex Geosuggest v1 / Ответ Яндекс Геосаджеста v1 */
export interface YandexSuggestResponse {
  readonly results?: readonly YandexSuggestResult[]
}
