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
  /** Returns the Goong REST API key / Возвращает ключ REST API Goong */
  getApiKey(): string {
    return this.options.apiKey
  }

  /** Returns the Goong map tiles key / Возвращает ключ тайлов карты Goong */
  getMapTilesKey(): string {
    return this.options.mapTilesKey ?? this.options.apiKey
  }

  /** Returns the Goong REST API base URL / Возвращает базовый URL REST API Goong */
  getRestUrl(): string {
    return this.options.restUrl ?? DEFAULT_GOONG_REST_URL
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.goong
  }

  /** Loads Goong JS SDK and CSS from CDN or reuses `window.goongjs` / Загружает SDK Goong JS */
  protected async initSdk(): Promise<VectorMapSdk> {
    const windowRecord = window as unknown as { goongjs?: VectorMapSdk }

    if (!windowRecord.goongjs) {
      const loadOptions = {
        timeout: this.options.timeout,
        nonce: this.options.nonce
      }

      await Promise.all([
        loadExternalStylesheet(this.options.styleUrl ?? DEFAULT_GOONG_STYLE_URL, loadOptions, this.errorCenter).catch(() => {}),
        loadExternalScript(this.options.scriptUrl ?? DEFAULT_GOONG_SCRIPT_URL, loadOptions, this.errorCenter)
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
