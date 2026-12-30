import type { MapLoaderOptions } from './mapsTypes'

/** Loader options for Goong Maps (Vietnam) / Параметры загрузчика Goong Maps (Вьетнам) */
export interface GoongMapLoaderOptions extends MapLoaderOptions {
  /** Goong REST API key / Ключ REST API Goong */
  readonly apiKey: string
  /** Optional Goong map tiles key (defaults to apiKey) / Отдельный ключ тайлов карты Goong (по умолчанию apiKey) */
  readonly mapTilesKey?: string
  /** Optional Goong REST API base URL / Необязательный базовый URL REST API Goong */
  readonly restUrl?: string
}

/** Address component returned by Goong API / Компонент адреса от API Goong */
export interface GoongAddressComponent {
  readonly long_name?: string
  readonly short_name?: string
}

/** Raw place result returned by Goong Place Detail / Geocode API / Сырой объект места от Goong API */
export interface GoongRawPlace {
  readonly place_id?: string
  readonly name?: string
  readonly formatted_address?: string
  readonly geometry?: {
    readonly location?: {
      readonly lat?: number
      readonly lng?: number
    }
  }
  readonly compound?: {
    readonly district?: string
    readonly commune?: string
    readonly province?: string
  }
  readonly address_components?: readonly GoongAddressComponent[]
  readonly types?: readonly string[]
}

/** Envelope returned by Goong AutoComplete API / Ответ Goong AutoComplete API */
export interface GoongAutocompleteResponse {
  readonly status?: string
  readonly error_message?: string
  readonly predictions?: readonly {
    readonly place_id?: string
    readonly description?: string
    readonly structured_formatting?: {
      readonly main_text?: string
      readonly secondary_text?: string
    }
    readonly types?: readonly string[]
  }[]
}

/** Envelope returned by Goong Place Detail API / Ответ Goong Place Detail API */
export interface GoongPlaceDetailResponse {
  readonly status?: string
  readonly error_message?: string
  readonly result?: GoongRawPlace
}

/** Envelope returned by Goong Geocode API / Ответ Goong Geocode API */
export interface GoongGeocodeResponse {
  readonly status?: string
  readonly error_message?: string
  readonly results?: readonly GoongRawPlace[]
}
