/// <reference types="google.maps" />

import type { MapLoaderOptions, MapViewOptions } from './mapsTypes'

/**
 * Loader options for Google Maps.
 * Note: inherited `scriptUrl`, `styleUrl`, `timeout`, and `nonce` options are ignored by `@googlemaps/js-api-loader` v2.
 *
 * Параметры загрузчика Google Maps.
 * Примечание: унаследованные параметры `scriptUrl`, `styleUrl`, `timeout` и `nonce` игнорируются в `@googlemaps/js-api-loader` v2.
 */
export interface GoogleMapLoaderOptions extends MapLoaderOptions {
  /** API key from Google Cloud Console / Ключ API из Google Cloud Console */
  readonly apiKey: string
}

/** Options of a Google map / Параметры карты Google */
export interface GoogleMapViewOptions extends MapViewOptions {
  /**
   * Map ID from Google Cloud Console, required for advanced markers. `DEMO_MAP_ID` can be used for testing
   *
   * Map ID из Google Cloud Console, нужен для расширенных меток. Для тестов подходит `DEMO_MAP_ID`
   */
  readonly mapId: string
}

/** Loads a library of the Google Maps JavaScript API / Загружает библиотеку Google Maps JavaScript API */
export type GoogleMapsImportLibrary = <Name extends keyof google.maps.ImportLibraryMap>(
  name: Name
) => Promise<google.maps.ImportLibraryMap[Name]>
