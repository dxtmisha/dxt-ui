import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { loadExternalStylesheet } from '../../functions/loadExternalStylesheet'
import { MapProvider } from '../../types/mapsTypes'
import type { MapboxLoaderOptions } from '../../types/mapboxTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/** Default Mapbox GL JS script URL / URL скрипта Mapbox GL JS по умолчанию */
const DEFAULT_MAPBOX_SCRIPT_URL = 'https://api.mapbox.com/mapbox-gl-js/v3.9.4/mapbox-gl.js'

/** Default Mapbox GL CSS URL / URL стилей Mapbox GL по умолчанию */
const DEFAULT_MAPBOX_STYLE_URL = 'https://api.mapbox.com/mapbox-gl-js/v3.9.4/mapbox-gl.css'

/** Default Mapbox Geocoding API v6 URL / Базовый URL Mapbox Geocoding API v6 */
export const DEFAULT_MAPBOX_GEOCODING_URL = 'https://api.mapbox.com/search/geocode/v6/'

/**
 * Loader for Mapbox GL JS and Geocoding API v6.
 *
 * Загрузчик Mapbox GL JS и Geocoding API v6.
 */
export class MapboxMapLoader extends MapLoaderAbstract<VectorMapSdk, MapboxLoaderOptions> {
  /** Returns the Mapbox access token / Возвращает токен доступа Mapbox */
  getApiKey(): string {
    return this.options.apiKey.trim()
  }

  /** Returns the configured Geocoding API base URL / Возвращает базовый URL Geocoding API */
  getGeocodingUrl(): string {
    return this.options.geocodingUrl?.trim() || DEFAULT_MAPBOX_GEOCODING_URL
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.mapbox
  }

  /** Loads Mapbox GL JS and CSS and assigns `accessToken` / Загружает Mapbox GL JS и CSS */
  protected async initSdk(): Promise<VectorMapSdk> {
    const windowRecord = window as unknown as { mapboxgl?: VectorMapSdk }

    if (!windowRecord.mapboxgl) {
      const styleUrl = this.options.styleUrl?.trim() || DEFAULT_MAPBOX_STYLE_URL
      const scriptUrl = this.options.scriptUrl?.trim() || DEFAULT_MAPBOX_SCRIPT_URL
      const loadOptions = {
        timeout: this.options.timeout,
        nonce: this.options.nonce
      }

      await Promise.all([
        loadExternalStylesheet(styleUrl, loadOptions, this.errorCenter).catch(() => {}),
        loadExternalScript(scriptUrl, loadOptions, this.errorCenter)
      ])
    }

    if (!windowRecord.mapboxgl) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Mapbox GL global "mapboxgl" was not found after loading the script'
      })
    }

    const sdk = windowRecord.mapboxgl
    sdk.accessToken = this.getApiKey()
    return sdk
  }
}
