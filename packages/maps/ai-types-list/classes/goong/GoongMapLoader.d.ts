// md5:35785931998d0abdd01fafd464d7150f true
export declare const DEFAULT_GOONG_REST_URL = "https://rsapi.goong.io/";
/** Loader for Goong Maps (Vietnam) JS SDK and REST API. @keywords goong maps loader vietnam sdk rest api */
export declare class GoongMapLoader extends MapLoaderAbstract<VectorMapSdk, GoongMapLoaderOptions> {
    /** Returns the Goong REST API key. @keywords goong api key rest */
    getApiKey(): string;
    /** Returns the Goong map tiles key, falling back to the REST API key when empty. @keywords goong map tiles key fallback */
    getMapTilesKey(): string;
    /** Returns the Goong REST API base URL. @keywords goong rest url base endpoint */
    getRestUrl(): string;
}