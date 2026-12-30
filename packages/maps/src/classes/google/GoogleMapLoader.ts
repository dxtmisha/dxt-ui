/// <reference types="google.maps" />

import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapLoaderAbstract } from '../abstract/MapLoaderAbstract'
import { MapProvider } from '../../types/mapsTypes'
import type { GoogleMapLoaderOptions, GoogleMapsImportLibrary } from '../../types/googleMapsTypes'

/**
 * Loader for the Google Maps JavaScript API.
 * `@googlemaps/js-api-loader` is an optional peer dependency and is imported dynamically on first use.
 * Google accepts connection options once per page, so create one loader instance and share it.
 *
 * Загрузчик Google Maps JavaScript API.
 * `@googlemaps/js-api-loader` — опциональная зависимость, импортируется динамически при первом использовании.
 * Google принимает параметры подключения один раз на странице, поэтому создайте один загрузчик и переиспользуйте его.
 */
export class GoogleMapLoader extends MapLoaderAbstract<GoogleMapsImportLibrary, GoogleMapLoaderOptions> {
  /** Whether options have already been passed to Google / Переданы ли уже параметры в Google */
  private isConfigured = false

  /**
   * Resets the cached SDK and configuration flag so a subsequent `load()` initializes again.
   *
   * Сбрасывает кеш SDK и флаг конфигурации для повторной инициализации.
   */
  reset(): this {
    this.isConfigured = false
    return super.reset()
  }

  /**
   * Loads a specific Google Maps library, bootstrapping the SDK first if needed.
   *
   * Загружает указанную библиотеку Google Maps, при необходимости инициализируя SDK.
   * @param name library name / название библиотеки
   * @returns loaded library module / загруженный модуль библиотеки
   */
  async importLibrary<Name extends keyof google.maps.ImportLibraryMap>(
    name: Name
  ): Promise<google.maps.ImportLibraryMap[Name]> {
    const importLibrary = await this.load()

    try {
      return await importLibrary(name)
    } catch (error) {
      return new ErrorCenterThrowInstance(this.errorCenter).handle(
        {
          group: 'maps',
          code: 'libraryLoadFailed',
          message: `Failed to load Google Maps library "${String(name)}"`,
          details: error
        },
        error
      )
    }
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.google
  }

  /**
   * Dynamically imports `@googlemaps/js-api-loader`, configures it and waits for `core`.
   *
   * Динамически импортирует `@googlemaps/js-api-loader`, настраивает и ожидает библиотеку `core`.
   * @returns Google Maps library importer / функция загрузки библиотек Google Maps
   */
  protected async initSdk(): Promise<GoogleMapsImportLibrary> {
    const thrower = new ErrorCenterThrowInstance(this.errorCenter)
    const { importLibrary, setOptions } = await import('@googlemaps/js-api-loader')
      .catch((error: unknown) => thrower.handle(
        {
          group: 'maps',
          code: 'sdkUnavailable',
          message: 'Failed to load "@googlemaps/js-api-loader". Make sure it is installed: npm install @googlemaps/js-api-loader',
          details: error
        },
        error
      ))

    try {
      if (!this.isConfigured) {
        const version = this.options.version?.trim() || 'weekly'
        const language = this.getLanguage().trim()
        const region = this.getRegion().trim()

        setOptions({
          key: this.options.apiKey.trim(),
          v: version,
          ...(language && { language }),
          ...(region && { region })
        })
        this.isConfigured = true
      }

      await importLibrary('core')
    } catch (error) {
      thrower.handle(
        {
          group: 'maps',
          code: 'sdkLoadFailed',
          message: 'Failed to initialize Google Maps JavaScript API',
          details: error
        },
        error
      )
    }

    return importLibrary
  }
}
