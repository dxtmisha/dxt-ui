import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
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
    errorCenter?: ConstructorParameters<typeof MapLoaderAbstract>[1]
  ) {
    super(options, errorCenter)
  }

  /** Returns the configured Nominatim API base URL / Возвращает базовый URL Nominatim */
  getNominatimUrl(): string {
    return this.options.nominatimUrl ?? DEFAULT_OSM_NOMINATIM_URL
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.openStreetMap
  }

  /** OpenStreetMap with Leaflet requires no API key / OpenStreetMap не требует ключа API */
  protected requiresApiKey(): boolean {
    return false
  }

  /** Loads Leaflet JS and CSS from CDN or reuses `window.L` / Загружает Leaflet JS и CSS */
  protected async initSdk(): Promise<OpenStreetMapSdk> {
    const windowRecord = window as unknown as { L?: OpenStreetMapSdk }

    if (windowRecord.L) {
      return windowRecord.L
    }

    const scriptUrl = this.options.scriptUrl ?? DEFAULT_LEAFLET_SCRIPT_URL
    const styleUrl = this.options.styleUrl ?? DEFAULT_LEAFLET_STYLE_URL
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
}
