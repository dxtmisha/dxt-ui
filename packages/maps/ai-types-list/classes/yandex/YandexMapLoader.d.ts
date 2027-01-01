// md5:107aeed4c0d3ca95b3c82423c78b8352 true
/** Default Yandex Geocoder HTTP API base URL. @keywords yandex geocoder url default base endpoint */
export declare const DEFAULT_YANDEX_GEOCODER_URL = "https://geocode-maps.yandex.ru/1.x/";
/** Default Yandex Geosuggest HTTP API base URL. @keywords yandex suggest geosuggest url default base endpoint */
export declare const DEFAULT_YANDEX_SUGGEST_URL = "https://suggest-maps.yandex.ru/v1/";
/** Loader for Yandex Maps JavaScript API v3, HTTP Geocoder and Geosuggest. @keywords yandex maps loader sdk geocoder geosuggest api */
export declare class YandexMapLoader extends MapLoaderAbstract<YandexMapsSdk, YandexMapLoaderOptions> {
    /** Returns API key for HTTP Geocoder. @keywords yandex geocoder api key */
    getGeocoderApiKey(): string;
    /** Returns Geocoder API base URL. @keywords yandex geocoder url base endpoint */
    getGeocoderUrl(): string;
    /** Returns API key for Geosuggest. @keywords yandex suggest geosuggest api key */
    getSuggestApiKey(): string;
    /** Returns Geosuggest API base URL. @keywords yandex suggest geosuggest url base endpoint */
    getSuggestUrl(): string;
}