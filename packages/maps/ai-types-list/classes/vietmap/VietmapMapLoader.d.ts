// md5:de71e0ffa3871a623c53eae3a7688332 true
/** Default Vietmap REST API v3 base URL. @keywords vietmap rest api url default */
export declare const DEFAULT_VIETMAP_REST_URL = "https://maps.vietmap.vn/api/";
/** Loader for Vietmap (Vietnam) GL JS SDK and REST API v3. @keywords vietmap loader map sdk vietnam */
export declare class VietmapMapLoader extends MapLoaderAbstract<VectorMapSdk, VietmapLoaderOptions> {
    /** Returns the Vietmap API key. @keywords vietmap api key credential */
    getApiKey(): string;
    /** Returns the Vietmap REST API base URL. @keywords vietmap rest api url base */
    getRestUrl(): string;
}