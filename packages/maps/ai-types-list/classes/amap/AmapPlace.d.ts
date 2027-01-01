// md5:f57b465235078177c1a5f48be82f7574 true
/** Place data returned by AMap (Gaode / 高德地图) REST API v3. @keywords amap gaode place rest api v3 */
export declare class AmapPlace extends PlaceAbstract<AmapRawPlace> {
    /** Creates an AMap place instance. @keywords amap place constructor language coordinateSystem */
    constructor(item?: AmapRawPlace, language?: string, coordinateSystem?: Exclude<MapCoordinateSystem, 'bd09'>);
}