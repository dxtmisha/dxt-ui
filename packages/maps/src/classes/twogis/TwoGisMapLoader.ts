import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { MapProvider } from '../../types/mapsTypes'
import type { TwoGisLoaderOptions, TwoGisSdk } from '../../types/twoGisTypes'

/** Default 2GIS MapGL script URL / URL скрипта 2GIS MapGL по умолчанию */
const DEFAULT_TWOGIS_SCRIPT_URL = 'https://mapgl.2gis.com/api/js/v1'

/** Default 2GIS Catalog API 3.0 URL / Базовый URL 2GIS Catalog API 3.0 */
export const DEFAULT_TWOGIS_CATALOG_URL = 'https://catalog.api.2gis.com/3.0/'

/**
 * Loader for 2GIS MapGL JS API and Catalog API 3.0.
 *
 * Загрузчик 2GIS MapGL JS API и Catalog API 3.0.
 */
export class TwoGisMapLoader extends MapLoaderAbstract<TwoGisSdk, TwoGisLoaderOptions> {
  /** Returns the 2GIS API key / Возвращает ключ API 2GIS */
  getApiKey(): string {
    return this.options.apiKey.trim()
  }

  /** Returns Catalog API key / Возвращает ключ Catalog API */
  getCatalogApiKey(): string {
    return this.options.catalogApiKey?.trim() || this.options.apiKey.trim()
  }

  /** Returns Catalog API base URL / Возвращает базовый URL Catalog API */
  getCatalogUrl(): string {
    return this.options.catalogUrl?.trim() || DEFAULT_TWOGIS_CATALOG_URL
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.twoGis
  }

  /** Loads 2GIS MapGL JS script and resolves `window.mapgl` / Загружает SDK 2GIS MapGL */
  protected async initSdk(): Promise<TwoGisSdk> {
    const windowRecord = window as unknown as { mapgl?: TwoGisSdk }

    if (!windowRecord.mapgl) {
      await loadExternalScript(
        this.options.scriptUrl?.trim() || DEFAULT_TWOGIS_SCRIPT_URL,
        { timeout: this.options.timeout, nonce: this.options.nonce },
        this.errorCenter
      )
    }

    if (!windowRecord.mapgl) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: '2GIS MapGL global "mapgl" was not found after loading the script'
      })
    }

    return windowRecord.mapgl
  }
}
