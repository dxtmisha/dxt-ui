import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { MapProvider } from '../../types/mapsTypes'
import type { YandexMapLoaderOptions, YandexMapsSdk } from '../../types/yandexMapsTypes'

/** Default Yandex Geocoder HTTP URL / Базовый URL Яндекс Геокодера */
export const DEFAULT_YANDEX_GEOCODER_URL = 'https://geocode-maps.yandex.ru/1.x/'

/** Default Yandex Geosuggest HTTP URL / Базовый URL Яндекс Геосаджеста */
export const DEFAULT_YANDEX_SUGGEST_URL = 'https://suggest-maps.yandex.ru/v1/'

/**
 * Loader for Yandex Maps JavaScript API v3, HTTP Geocoder and Geosuggest.
 *
 * Загрузчик Yandex Maps JavaScript API v3, HTTP Геокодера и Геосаджеста.
 */
export class YandexMapLoader extends MapLoaderAbstract<YandexMapsSdk, YandexMapLoaderOptions> {
  /** Returns API key for HTTP Geocoder / Возвращает ключ API для HTTP Геокодера */
  getGeocoderApiKey(): string {
    return this.options.geocoderApiKey ?? this.options.apiKey
  }

  /** Returns Geocoder API base URL / Возвращает базовый URL Геокодера */
  getGeocoderUrl(): string {
    return this.options.geocoderUrl ?? DEFAULT_YANDEX_GEOCODER_URL
  }

  /** Returns API key for Geosuggest / Возвращает ключ API для Геосаджеста */
  getSuggestApiKey(): string {
    return this.options.suggestApiKey ?? this.options.apiKey
  }

  /** Returns Geosuggest API base URL / Возвращает базовый URL Геосаджеста */
  getSuggestUrl(): string {
    return this.options.suggestUrl ?? DEFAULT_YANDEX_SUGGEST_URL
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.yandex
  }

  /** Formats Yandex locale code such as `ru_RU` or `en_US` / Форматирует локаль Yandex */
  protected toYandexLocale(): string {
    const language = this.getLanguage().toLowerCase()
    const region = this.getRegion().toUpperCase()

    if (language === 'ru') {
      return 'ru_RU'
    }

    if (language === 'en') {
      return 'en_US'
    }

    if (language === 'tr') {
      return 'tr_TR'
    }

    if (language === 'uk') {
      return 'uk_UA'
    }

    return `${language}_${region || 'US'}`
  }

  /** Loads Yandex Maps v3 script and awaits `ymaps3.ready` / Загружает SDK Yandex Maps v3 */
  protected async initSdk(): Promise<YandexMapsSdk> {
    const windowRecord = window as unknown as { ymaps3?: YandexMapsSdk }

    if (!windowRecord.ymaps3) {
      const scriptUrl = this.options.scriptUrl
        ?? `https://api-maps.yandex.ru/v3/?apikey=${encodeURIComponent(this.options.apiKey)}&lang=${encodeURIComponent(this.toYandexLocale())}`

      await loadExternalScript(
        scriptUrl,
        { timeout: this.options.timeout, nonce: this.options.nonce },
        this.errorCenter
      )
    }

    if (!windowRecord.ymaps3) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Yandex Maps global "ymaps3" was not found after loading the script'
      })
    }

    const sdk = windowRecord.ymaps3
    await sdk.ready
    return sdk
  }
}
