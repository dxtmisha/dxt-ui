// md5:d4e8d72dd047d492a6e8d343498cc88c true
/** Baidu Maps JS API GL marker implementation. @keywords Baidu, maps, marker, map, GL */
export declare class BaiduMapMarker extends MapMarkerAbstract<BaiduMapInstance, BaiduMarkerInstance> {
    /** Creates a Baidu Maps marker bound to the given map, position, and options. @keywords constructor, marker, Baidu, map */
    constructor(loader: BaiduMapLoader, sdk: BaiduMapsSdk, id: string, map: BaiduMapInstance, position: MapCoordinates, options?: MapMarkerOptions);
}