// md5:228328f8461caa2b67a5ef25bd186216 true
/** Default Baidu Web Service API URL. @keywords baidu, rest, api, url, default, endpoint */
export declare const DEFAULT_BAIDU_REST_URL = "https://api.map.baidu.com/";
/** Loader for Baidu Maps (百度地图) JS API GL 1.0 and Web Service API; converts coordinates between WGS-84 and BD-09 unless `coordinateSystem: 'bd09'`. @keywords baidu, maps, loader, sdk, coordinates, bd09, wgs84, rest, api */
export declare class BaiduMapLoader extends MapLoaderAbstract<BaiduMapsSdk, BaiduMapLoaderOptions> {
    /** Returns the public coordinate system exposed by this loader (WGS-84 or BD-09). @keywords coordinate system, public, wgs84, bd09 */
    getCoordinateSystem(): Exclude<MapCoordinateSystem, 'gcj02'>;
    /** Returns the REST API AK key. @keywords rest, api, ak, key, credentials */
    getRestApiKey(): string;
    /** Returns the REST API base URL. @keywords rest, api, url, base, endpoint */
    getRestUrl(): string;
    /** Converts provider BD-09 coordinates to the public coordinate system. @keywords convert, coordinates, bd09, from provider */
    fromProviderCoordinates(coordinates: MapCoordinates): MapCoordinates;
    /** Converts public coordinates to Baidu BD-09 coordinates. @keywords convert, coordinates, bd09, to provider */
    toProviderCoordinates(coordinates: MapCoordinates): MapCoordinates;
}