import {
  ErrorCenterThrowInstance,
  isDomRuntime,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { loadExternalStylesheet } from '../../functions/loadExternalStylesheet'
import { MapProvider } from '../../types/mapsTypes'
import type { OpenStreetMapLoaderOptions, OpenStreetMapSdk } from '../../types/openStreetMapTypes'

/** Default Leaflet script URL / URL скрипта Leaflet по умолчанию */
const DEFAULT_LEAFLET_SCRIPT_URL = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'

/** Default Leaflet stylesheet URL / URL таблицы стилей Leaflet по умолчанию */
const DEFAULT_LEAFLET_STYLE_URL = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'

/** Default Nominatim API base URL / Базовый URL Nominatim по умолчанию */
export const DEFAULT_OSM_NOMINATIM_URL = 'https://nominatim.openstreetmap.org/'

/**
 * Loader for OpenStreetMap maps powered by Leaflet JS and Nominatim geocoding.
 * Requires no API key.
 *
 * Загрузчик карт OpenStreetMap на базе Leaflet JS и геокодера Nominatim.
 * Не требует ключа API.
 */
export class OpenStreetMapLoader extends MapLoaderAbstract<OpenStreetMapSdk, OpenStreetMapLoaderOptions> {
  /**
   * Constructor
   * @param options OpenStreetMap loader options / параметры загрузчика OpenStreetMap
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    options: OpenStreetMapLoaderOptions = {},
    errorCenter?: ErrorCenterInstance
  ) {
    super(options, errorCenter)
  }

  /**
   * Returns the configured Nominatim API base URL, falling back to the default endpoint
   * when omitted, empty, or unsafe.
   *
   * Возвращает базовый URL Nominatim, подставляя адрес по умолчанию,
   * если параметр не задан, пуст или небезопасен.
   * @returns safe Nominatim base URL / безопасный базовый URL Nominatim
   */
  getNominatimUrl(): string {
    const configuredUrl = this.options.nominatimUrl?.trim()

    if (configuredUrl && isSafeMapUrl(configuredUrl, false)) {
      return configuredUrl
    }

    return DEFAULT_OSM_NOMINATIM_URL
  }

  /**
   * Returns the canonical provider identifier.
   *
   * Возвращает канонический идентификатор провайдера.
   * @returns OpenStreetMap provider identifier / идентификатор провайдера OpenStreetMap
   */
  protected getProviderName(): MapProvider {
    return MapProvider.openStreetMap
  }

  /**
   * Loads Leaflet JS and CSS from CDN or reuses `window.L`.
   *
   * Загружает Leaflet JS и CSS из CDN или переиспользует `window.L`.
   * @returns loaded Leaflet SDK / загруженный SDK Leaflet
   */
  protected async initSdk(): Promise<OpenStreetMapSdk> {
    if (!isDomRuntime()) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'browserRequired',
        message: 'Maps SDK can only be loaded in a browser'
      })
    }

    const windowRecord = window as unknown as { L?: OpenStreetMapSdk }

    if (windowRecord.L) {
      return windowRecord.L
    }

    const scriptUrl = this.options.scriptUrl?.trim() || DEFAULT_LEAFLET_SCRIPT_URL
    const styleUrl = this.options.styleUrl?.trim() || DEFAULT_LEAFLET_STYLE_URL
    const loadOptions = {
      timeout: this.options.timeout,
      nonce: this.options.nonce
    }

    await Promise.all([
      loadExternalStylesheet(styleUrl, loadOptions, this.errorCenter).catch(() => {}),
      loadExternalScript(scriptUrl, loadOptions, this.errorCenter)
    ])

    if (!windowRecord.L) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Leaflet SDK global "L" was not found after loading the script'
      })
    }

    return windowRecord.L
  }

  /**
   * Indicates that OpenStreetMap with Leaflet requires no API key.
   *
   * Указывает, что OpenStreetMap с Leaflet не требует ключа API.
   * @returns false because no API key is required / false, так как ключ API не требуется
   */
  protected requiresApiKey(): boolean {
    return false
  }
}
