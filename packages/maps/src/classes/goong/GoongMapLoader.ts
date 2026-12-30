import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { loadExternalStylesheet } from '../../functions/loadExternalStylesheet'
import { MapProvider } from '../../types/mapsTypes'
import type { GoongMapLoaderOptions } from '../../types/goongMapsTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/** Default Goong JS script URL / URL скрипта Goong JS по умолчанию */
const DEFAULT_GOONG_SCRIPT_URL = 'https://cdn.jsdelivr.net/npm/@goongmaps/goong-js@1.0.9/dist/goong-js.js'

/** Default Goong JS stylesheet URL / URL стилей Goong JS по умолчанию */
const DEFAULT_GOONG_STYLE_URL = 'https://cdn.jsdelivr.net/npm/@goongmaps/goong-js@1.0.9/dist/goong-js.css'

/** Default Goong REST API base URL / Базовый URL REST API Goong */
export const DEFAULT_GOONG_REST_URL = 'https://rsapi.goong.io/'

/**
 * Loader for Goong Maps (Vietnam) JS SDK and REST API.
 *
 * Загрузчик Goong Maps (Вьетнам) JS SDK и REST API.
 */
export class GoongMapLoader extends MapLoaderAbstract<VectorMapSdk, GoongMapLoaderOptions> {
  /**
   * Returns the Goong REST API key.
   *
   * Возвращает ключ REST API Goong.
   * @returns REST API key / ключ REST API
   */
  getApiKey(): string {
    return this.options.apiKey?.trim() ?? ''
  }

  /**
   * Returns the Goong map tiles key (falling back to the REST API key when empty).
   *
   * Возвращает ключ тайлов карты Goong (с откатом к ключу REST API при пустом значении).
   * @returns map tiles key / ключ тайлов карты
   */
  getMapTilesKey(): string {
    return this.options.mapTilesKey?.trim() || this.getApiKey()
  }

  /**
   * Returns the Goong REST API base URL.
   *
   * Возвращает базовый URL REST API Goong.
   * @returns REST API base URL / базовый URL REST API
   */
  getRestUrl(): string {
    return this.options.restUrl?.trim() || DEFAULT_GOONG_REST_URL
  }

  /**
   * Returns the canonical provider identifier.
   *
   * Возвращает канонический идентификатор провайдера.
   * @returns provider identifier / идентификатор провайдера
   */
  protected getProviderName(): MapProvider {
    return MapProvider.goong
  }

  /**
   * Loads Goong JS SDK and CSS from CDN or reuses `window.goongjs`.
   *
   * Загружает SDK и стили Goong JS с CDN или переиспользует `window.goongjs`.
   * @returns loaded Goong JS SDK / загруженный SDK Goong JS
   */
  protected async initSdk(): Promise<VectorMapSdk> {
    const windowRecord = window as unknown as { goongjs?: VectorMapSdk }

    if (!windowRecord.goongjs) {
      const loadOptions = {
        timeout: this.options.timeout,
        nonce: this.options.nonce
      }
      const scriptUrl = this.options.scriptUrl?.trim() || DEFAULT_GOONG_SCRIPT_URL
      const styleUrl = this.options.styleUrl?.trim() || DEFAULT_GOONG_STYLE_URL

      await Promise.all([
        loadExternalStylesheet(styleUrl, loadOptions, this.errorCenter).catch(() => {}),
        loadExternalScript(scriptUrl, loadOptions, this.errorCenter)
      ])
    }

    if (!windowRecord.goongjs) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Goong JS global "goongjs" was not found after loading the script'
      })
    }

    const sdk = windowRecord.goongjs
    sdk.accessToken = this.getMapTilesKey()
    return sdk
  }
}
