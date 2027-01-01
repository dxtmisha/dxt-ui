// md5:355a95f56ab18a4ea3b3052d238d8853 true
/** Marker implementation for AMap (Gaode) JS API 2.0. @keywords marker amap gaode map implementation */
export declare class AmapMapMarker extends MapMarkerAbstract<AmapMapInstance, AmapMarkerInstance> {
    /** Creates an AMap marker bound to its loader, SDK, map instance and initial position. @keywords constructor marker amap create */
    constructor(loader: AmapMapLoader, sdk: AmapSdk, id: string, map: AmapMapInstance, position: MapCoordinates, options?: MapMarkerOptions);
}