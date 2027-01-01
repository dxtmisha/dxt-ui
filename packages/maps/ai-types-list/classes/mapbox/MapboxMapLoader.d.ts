// md5:7e8fc200bc5610fe3d5763918c7193d9 true
export declare const DEFAULT_MAPBOX_GEOCODING_URL = "https://api.mapbox.com/search/geocode/v6/";
/** Loader for Mapbox GL JS and Mapbox Geocoding API v6. @keywords mapbox loader geocoding vector-map */
export declare class MapboxMapLoader extends MapLoaderAbstract<VectorMapSdk, MapboxLoaderOptions> {
    /** Returns the Mapbox access token. @keywords mapbox access-token api-key */
    getApiKey(): string;
    /** Returns the configured Mapbox Geocoding API base URL. @keywords mapbox geocoding url endpoint */
    getGeocodingUrl(): string;
}