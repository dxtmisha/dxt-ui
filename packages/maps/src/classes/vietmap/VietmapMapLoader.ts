import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { loadExternalStylesheet } from '../../functions/loadExternalStylesheet'
import { MapProvider } from '../../types/mapsTypes'
import type { VietmapLoaderOptions } from '../../types/vietmapTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/** Default Vietmap GL JS script URL / URL скрипта Vietmap GL JS по умолчанию */
const DEFAULT_VIETMAP_SCRIPT_URL = 'https://unpkg.com/@vietmap/vietmap-gl-js@6.0.1/dist/vietmap-gl.js'

/** Default Vietmap GL JS stylesheet URL / URL стилей Vietmap GL JS по умолчанию */
const DEFAULT_VIETMAP_STYLE_URL = 'https://unpkg.com/@vietmap/vietmap-gl-js@6.0.1/dist/vietmap-gl.css'

/** Default Vietmap REST API v3 URL / Базовый URL REST API Vietmap v3 */
export const DEFAULT_VIETMAP_REST_URL = 'https://maps.vietmap.vn/api/'

/**
 * Loader for Vietmap (Vietnam) GL JS SDK and REST API v3.
 *
 * Загрузчик Vietmap (Вьетнам) GL JS SDK и REST API v3.
 */
export class VietmapMapLoader extends MapLoaderAbstract<VectorMapSdk, VietmapLoaderOptions> {
  /** Returns the Vietmap API key / Возвращает ключ API Vietmap */
  getApiKey(): string {
    return this.options.apiKey
  }

  /** Returns the Vietmap REST API base URL / Возвращает базовый URL REST API Vietmap */
  getRestUrl(): string {
    return this.options.restUrl ?? DEFAULT_VIETMAP_REST_URL
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.vietmap
  }

  /** Loads Vietmap GL JS SDK and CSS from CDN or reuses `window.vietmapgl` / Загружает SDK Vietmap GL */
  protected async initSdk(): Promise<VectorMapSdk> {
    const windowRecord = window as unknown as { vietmapgl?: VectorMapSdk }

    if (!windowRecord.vietmapgl) {
      const loadOptions = {
        timeout: this.options.timeout,
        nonce: this.options.nonce
      }

      await Promise.all([
        loadExternalStylesheet(this.options.styleUrl ?? DEFAULT_VIETMAP_STYLE_URL, loadOptions, this.errorCenter).catch(() => {}),
        loadExternalScript(this.options.scriptUrl ?? DEFAULT_VIETMAP_SCRIPT_URL, loadOptions, this.errorCenter)
      ])
    }

    if (!windowRecord.vietmapgl) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Vietmap GL global "vietmapgl" was not found after loading the script'
      })
    }

    return windowRecord.vietmapgl
  }
}
