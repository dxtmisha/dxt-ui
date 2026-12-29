/// <reference types="google.maps" />

import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

import { MapsLoaderAbstract } from './MapsLoaderAbstract'
import type { GoogleMapsImportLibrary } from '../types/googleMapsTypes'

/**
 * Loader of the Google Maps JavaScript API.
 * `@googlemaps/js-api-loader` is an optional dependency and is imported only on first use.
 * Google accepts the connection options once per page, so create one loader and share it.
 *
 * Загрузчик Google Maps JavaScript API.
 * `@googlemaps/js-api-loader` — опциональная зависимость, импортируется только при первом обращении.
 * Google принимает параметры подключения один раз на странице, поэтому создайте один загрузчик и переиспользуйте его.
 */
export class GoogleMapsLoader extends MapsLoaderAbstract<GoogleMapsImportLibrary> {
  /** Whether the options are already passed to Google / Переданы ли уже параметры в Google */
  private isConfigured = false

  /**
   * Loads a library of the API, loading the API itself if needed.
   *
   * Загружает библиотеку API, при необходимости и сам API.
   * @param name library name / название библиотеки
   * @returns library classes / классы библиотеки
   */
  async importLibrary<Name extends keyof google.maps.ImportLibraryMap>(
    name: Name
  ): Promise<google.maps.ImportLibraryMap[Name]> {
    const importLibrary = await this.load()
    return importLibrary(name)
  }

  /**
   * Imports the loader package, passes the options and waits for the API script.
   *
   * Импортирует пакет загрузчика, передаёт параметры и ждёт скрипт API.
   * @returns library import function / функция загрузки библиотек
   * @throws {ErrorCenterError} if `@googlemaps/js-api-loader` cannot be loaded / если `@googlemaps/js-api-loader` не удаётся загрузить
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
