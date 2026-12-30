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
  /**
   * Returns the Vietmap API key.
   *
   * Возвращает ключ API Vietmap.
   * @returns API key / ключ API
   */
  getApiKey(): string {
    return this.options.apiKey?.trim() ?? ''
  }

  /**
   * Returns the Vietmap REST API base URL.
   *
   * Возвращает базовый URL REST API Vietmap.
   * @returns REST API base URL / базовый URL REST API
   */
  getRestUrl(): string {
    return this.options.restUrl?.trim() || DEFAULT_VIETMAP_REST_URL
  }

  /**
   * Returns the canonical provider identifier.
   *
   * Возвращает канонический идентификатор провайдера.
   * @returns provider identifier / идентификатор провайдера
   */
  protected getProviderName(): MapProvider {
    return MapProvider.vietmap
  }

  /**
   * Loads Vietmap GL JS SDK and CSS from CDN or reuses `window.vietmapgl`.
   *
   * Загружает SDK и стили Vietmap GL JS с CDN или переиспользует `window.vietmapgl`.
   * @returns loaded Vietmap GL JS SDK / загруженный SDK Vietmap GL JS
   */
  protected async initSdk(): Promise<VectorMapSdk> {
    const windowRecord = window as unknown as { vietmapgl?: VectorMapSdk }

    if (!windowRecord.vietmapgl) {
      const loadOptions = {
        timeout: this.options.timeout,
        nonce: this.options.nonce
      }
      const scriptUrl = this.options.scriptUrl?.trim() || DEFAULT_VIETMAP_SCRIPT_URL
      const styleUrl = this.options.styleUrl?.trim() || DEFAULT_VIETMAP_STYLE_URL

      await Promise.all([
        loadExternalStylesheet(styleUrl, loadOptions, this.errorCenter).catch(() => {}),
        loadExternalScript(scriptUrl, loadOptions, this.errorCenter)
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
