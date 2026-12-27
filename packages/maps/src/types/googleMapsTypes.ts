/// <reference types="google.maps" />

import type { MapViewOptions } from './mapsTypes'

/** Options of a Google map / Параметры карты Google */
export interface GoogleMapViewOptions extends MapViewOptions {
  /**
   * Map ID from Google Cloud Console, required for markers. `DEMO_MAP_ID` can be used for testing
   *
   * Map ID из Google Cloud Console, нужен для меток. Для тестов подходит `DEMO_MAP_ID`
   */
  readonly mapId: string
}

/** Loads a library of the Google Maps JavaScript API / Загружает библиотеку Google Maps JavaScript API */
export type GoogleMapsImportLibrary = <Name extends keyof google.maps.ImportLibraryMap>(
  name: Name
) => Promise<google.maps.ImportLibraryMap[Name]>
