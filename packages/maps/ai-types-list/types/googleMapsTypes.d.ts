// md5:733fba19f68a474fcb256aa2aba6b0de true
/** Google Maps loader options; inherited `scriptUrl`, `styleUrl`, `timeout`, and `nonce` are ignored in `@googlemaps/js-api-loader` v2. @keywords google maps loader options apiKey config */
export interface GoogleMapLoaderOptions extends MapLoaderOptions {
    /** API key from Google Cloud Console. @keywords google maps api key credentials */
    readonly apiKey: string;
}
/** Google map view options. @keywords google maps view options mapId advanced markers */
export interface GoogleMapViewOptions extends MapViewOptions {
    /** Map ID from Google Cloud Console; required for advanced markers. `DEMO_MAP_ID` works for testing. @keywords mapId google maps advanced markers demo */
    readonly mapId: string;
}
/** Loads a Google Maps JavaScript API library by name. @keywords google maps import library loader dynamic import */
export type GoogleMapsImportLibrary = <Name extends keyof google.maps.ImportLibraryMap>(name: Name) => Promise<google.maps.ImportLibraryMap[Name]>;