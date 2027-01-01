// md5:a19af2fd0d80ebefe3a89ab72aeb1912 true
/** Marker implementation for 2GIS MapGL JS API. @keywords TwoGisMapMarker 2GIS marker map */
export declare class TwoGisMapMarker extends MapMarkerAbstract<TwoGisMapInstance, TwoGisMarkerInstance> {
    /** Creates a 2GIS MapGL marker bound to a map at the given coordinates. @keywords constructor TwoGisMapMarker marker 2GIS */
    constructor(sdk: TwoGisSdk, id: string, map: TwoGisMapInstance, position: MapCoordinates, options?: MapMarkerOptions);
}