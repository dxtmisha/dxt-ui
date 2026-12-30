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
    return importLibrary(name)
  }

  /** Returns the canonical provider identifier / Возвращает идентификатор провайдера */
  protected getProviderName(): MapProvider {
    return MapProvider.google
  }

  /**
   * Dynamically imports `@googlemaps/js-api-loader`, configures it and waits for `core`.
   *
   * Динамически импортирует `@googlemaps/js-api-loader`, настраивает и ожидает библиотеку `core`.
   */
  protected async initSdk(): Promise<GoogleMapsImportLibrary> {
    const { importLibrary, setOptions } = await import('@googlemaps/js-api-loader')
      .catch((error: unknown) => new ErrorCenterThrowInstance(this.errorCenter).handle(
        {
          group: 'maps',
          code: 'sdkUnavailable',
          message: 'Failed to load "@googlemaps/js-api-loader". Make sure it is installed: npm install @googlemaps/js-api-loader',
          details: error
        },
        error
      ))

    if (!this.isConfigured) {
      setOptions({
        key: this.options.apiKey,
        v: this.options.version ?? 'weekly',
        language: this.getLanguage(),
        region: this.getRegion()
      })
      this.isConfigured = true
    }

    await importLibrary('core')
    return importLibrary
  }
}
