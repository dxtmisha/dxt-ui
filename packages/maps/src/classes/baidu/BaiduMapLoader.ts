import { ErrorCenterError, ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { convertCoordinates } from '../../functions/convertCoordinates'
import { loadExternalScript } from '../../functions/loadExternalScript'
import { MapProvider, type MapCoordinates, type MapCoordinateSystem } from '../../types/mapsTypes'
import type { BaiduMapLoaderOptions, BaiduMapsSdk } from '../../types/baiduMapsTypes'

/** Default Baidu Web Service API URL / Базовый URL Web Service API Baidu */
export const DEFAULT_BAIDU_REST_URL = 'https://api.map.baidu.com/'

/** Default Baidu SDK JSONP callback timeout in milliseconds / Таймаут инициализации JSONP-callback Baidu в миллисекундах */
const DEFAULT_BAIDU_INIT_TIMEOUT_MS = 15_000

/**
 * Loader for Baidu Maps (百度地图) JS API GL 1.0 and Web Service API.
 * Automatically converts between WGS-84 and BD-09 unless `coordinateSystem: 'bd09'` is configured.
 *
 * Загрузчик Baidu Maps (百度地图) JS API GL 1.0 и Web Service API.
 * Автоматически преобразует координаты между WGS-84 и BD-09, если не задано `coordinateSystem: 'bd09'`.
 */
export class BaiduMapLoader extends MapLoaderAbstract<BaiduMapsSdk, BaiduMapLoaderOptions> {
  /** Sequence counter for unique JSONP-style initialization callbacks / Счётчик callback-идентификаторов */
  private static callbackSequence = 0

  /** Returns the public coordinate system exposed by this loader / Возвращает внешнюю систему координат */
  getCoordinateSystem(): Exclude<MapCoordinateSystem, 'gcj02'> {
    return this.options.coordinateSystem ?? 'wgs84'
  }

  /** Returns the REST API AK key / Возвращает ключ AK для REST API */
  getRestApiKey(): string {
    return this.options.restApiKey?.trim() || this.options.apiKey
  }

  /** Returns the REST API base URL / Возвращает базовый URL REST API */
  getRestUrl(): string {
    return this.options.restUrl?.trim() || DEFAULT_BAIDU_REST_URL
  }

  /** Converts provider BD-09 coordinates to the public coordinate system / Из BD-09 во внешнюю систему */
  fromProviderCoordinates(coordinates: MapCoordinates): MapCoordinates {
    return convertCoordinates(coordinates, 'bd09', this.getCoordinateSystem())
  }

  /** Converts public coordinates to Baidu BD-09 coordinates / Из внешней системы в BD-09 */
  toProviderCoordinates(coordinates: MapCoordinates): MapCoordinates {
    return convertCoordinates(coordinates, this.getCoordinateSystem(), 'bd09')
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.baidu
  }

  /** Loads Baidu Maps GL script via global callback / Загружает SDK Baidu Maps GL */
  protected async initSdk(): Promise<BaiduMapsSdk> {
    const windowRecord = window as unknown as Record<string, unknown> & { BMapGL?: BaiduMapsSdk }

    if (windowRecord.BMapGL) {
      return windowRecord.BMapGL
    }

    const customScriptUrl = this.options.scriptUrl?.trim()

    if (customScriptUrl) {
      await loadExternalScript(
        customScriptUrl,
        { timeout: this.options.timeout, nonce: this.options.nonce },
        this.errorCenter
      )
    } else {
      const callbackName = `__dxtBaiduMapsInit_${++BaiduMapLoader.callbackSequence}`
      const rawTimeout = this.options.timeout ?? DEFAULT_BAIDU_INIT_TIMEOUT_MS
      const timeout = Number.isFinite(rawTimeout) ? rawTimeout : DEFAULT_BAIDU_INIT_TIMEOUT_MS
      const readyPromise = new Promise<void>((resolve, reject) => {
        let isSettled = false
        let timeoutId: ReturnType<typeof setTimeout> | undefined

        const cleanup = (): void => {
          if (timeoutId !== undefined) {
            clearTimeout(timeoutId)
            timeoutId = undefined
          }

          delete windowRecord[callbackName]
        }

        windowRecord[callbackName] = (): void => {
          if (isSettled) {
            return
          }

          isSettled = true
          cleanup()
          resolve()
        }

        if (timeout > 0) {
          timeoutId = setTimeout(() => {
            if (isSettled) {
              return
            }

            isSettled = true
            cleanup()
            const cause = this.errorCenter.assign({
              group: 'maps',
              code: 'scriptTimeout',
              message: 'Timed out waiting for Baidu Maps SDK initialization callback'
            })
            this.errorCenter.on(cause)
            reject(new ErrorCenterError(cause))
          }, timeout)
        }

        const version = this.options.version?.trim() || '1.0'
        const scriptUrl = `https://api.map.baidu.com/api?v=${encodeURIComponent(version)}&type=webgl&ak=${encodeURIComponent(this.options.apiKey.trim())}&callback=${callbackName}`

        loadExternalScript(
          scriptUrl,
          { timeout: this.options.timeout, nonce: this.options.nonce },
          this.errorCenter
        ).catch((error: unknown) => {
          if (isSettled) {
            return
          }

          isSettled = true
          cleanup()
          reject(error)
        })
      })

      await readyPromise
    }

    if (!windowRecord.BMapGL) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Baidu Maps global "BMapGL" was not found after loading the script'
      })
    }

    return windowRecord.BMapGL
  }
}
