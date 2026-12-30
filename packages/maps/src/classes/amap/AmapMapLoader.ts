import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { convertCoordinates } from '../../functions/convertCoordinates'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { MapProvider, type MapCoordinates, type MapCoordinateSystem } from '../../types/mapsTypes'
import type { AmapLoaderOptions, AmapSdk } from '../../types/amapTypes'

/** Default AMap Web Service REST API base URL / Базовый URL REST API AMap */
export const DEFAULT_AMAP_REST_URL = 'https://restapi.amap.com/v3/'

/**
 * Loader for AMap / Gaode Maps (高德地图) JS API 2.0 and REST API v3.
 * Automatically converts between WGS-84 and GCJ-02 unless `coordinateSystem: 'gcj02'` is configured.
 *
 * Загрузчик AMap / Gaode Maps (高德地图) JS API 2.0 и REST API v3.
 * Автоматически преобразует координаты между WGS-84 и GCJ-02, если не задано `coordinateSystem: 'gcj02'`.
 */
export class AmapMapLoader extends MapLoaderAbstract<AmapSdk, AmapLoaderOptions> {
  /** Returns the public coordinate system exposed by this loader / Возвращает внешнюю систему координат */
  getCoordinateSystem(): Exclude<MapCoordinateSystem, 'bd09'> {
    return this.options.coordinateSystem ?? 'wgs84'
  }

  /** Returns the REST API key / Возвращает ключ REST API */
  getRestApiKey(): string {
    return this.options.restApiKey?.trim() || this.options.apiKey
  }

  /** Returns the REST API base URL / Возвращает базовый URL REST API */
  getRestUrl(): string {
    return this.options.restUrl?.trim() || DEFAULT_AMAP_REST_URL
  }

  /** Converts provider GCJ-02 coordinates into the public coordinate system / Из GCJ-02 во внешнюю систему */
  fromProviderCoordinates(coordinates: MapCoordinates): MapCoordinates {
    return convertCoordinates(coordinates, 'gcj02', this.getCoordinateSystem())
  }

  /** Converts public coordinates into AMap GCJ-02 coordinates / Из внешней системы в GCJ-02 */
  toProviderCoordinates(coordinates: MapCoordinates): MapCoordinates {
    return convertCoordinates(coordinates, this.getCoordinateSystem(), 'gcj02')
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.amap
  }

  /** Configures security config and loads AMap JS API 2.0 / Загружает SDK AMap 2.0 */
  protected async initSdk(): Promise<AmapSdk> {
    const windowRecord = window as unknown as {
      AMap?: AmapSdk
      _AMapSecurityConfig?: {
        securityJsCode?: string
        serviceHost?: string
      }
    }

    if (this.options.securityJsCode || this.options.serviceHost) {
      windowRecord._AMapSecurityConfig = {
        ...(this.options.securityJsCode && { securityJsCode: this.options.securityJsCode }),
        ...(this.options.serviceHost && { serviceHost: this.options.serviceHost })
      }
    }

    if (!windowRecord.AMap) {
      const version = this.options.version?.trim() || '2.0'
      const normalizedPlugins = (this.options.plugins ?? [])
        .map(plugin => plugin.trim())
        .filter(Boolean)
      const plugins = normalizedPlugins.length > 0
        ? `&plugin=${encodeURIComponent(normalizedPlugins.join(','))}`
        : ''
      const scriptUrl = this.options.scriptUrl
        ?? `https://webapi.amap.com/maps?v=${encodeURIComponent(version)}&key=${encodeURIComponent(this.options.apiKey)}${plugins}`

      await loadExternalScript(
        scriptUrl,
        { timeout: this.options.timeout, nonce: this.options.nonce },
        this.errorCenter
      )
    }

    if (!windowRecord.AMap) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'AMap global "AMap" was not found after loading the script'
      })
    }

    return windowRecord.AMap
  }
}
