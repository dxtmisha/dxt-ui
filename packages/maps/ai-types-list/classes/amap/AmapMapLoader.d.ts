// md5:63743f3d84a7022c9d6e23d68ffc3efc true
/** Default AMap Web Service REST API base URL. @keywords amap rest api url default endpoint */
export declare const DEFAULT_AMAP_REST_URL = "https://restapi.amap.com/v3/";
/**
 * Loader for AMap / Gaode Maps (高德地图) JS API 2.0 and REST API v3; converts coordinates between WGS-84 and GCJ-02 unless `coordinateSystem: 'gcj02'` is set.
 * @keywords amap gaode loader coordinate gcj02 wgs84 rest sdk
 */
export declare class AmapMapLoader extends MapLoaderAbstract<AmapSdk, AmapLoaderOptions> {
    /** Returns the public coordinate system exposed by this loader (never `bd09`). @keywords coordinate system public gcj02 wgs84 */
    getCoordinateSystem(): Exclude<MapCoordinateSystem, 'bd09'>;
    /** Returns the AMap Web Service REST API key. @keywords rest api key token amap */
    getRestApiKey(): string;
    /** Returns the AMap REST API base URL. @keywords rest api url base endpoint amap */
    getRestUrl(): string;
    /** Converts provider GCJ-02 coordinates into the public coordinate system. @keywords from provider coordinates convert gcj02 public */
    fromProviderCoordinates(coordinates: MapCoordinates): MapCoordinates;
    /** Converts public coordinates into AMap GCJ-02 coordinates. @keywords to provider coordinates convert gcj02 amap */
    toProviderCoordinates(coordinates: MapCoordinates): MapCoordinates;
}