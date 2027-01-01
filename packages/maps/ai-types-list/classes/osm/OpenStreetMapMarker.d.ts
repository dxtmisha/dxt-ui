// md5:49d52a386e73eeb5c943837090ada2e1 true
/** Marker implementation for OpenStreetMap (Leaflet). @keywords OpenStreetMap Leaflet marker map */
export declare class OpenStreetMapMarker extends MapMarkerAbstract<OpenStreetMapInstance, OpenStreetMapMarkerInstance> {
    /** Creates an OpenStreetMap Leaflet marker bound to a map instance at the given position. @keywords constructor OpenStreetMap Leaflet marker init */
    constructor(sdk: OpenStreetMapSdk, id: string, map: OpenStreetMapInstance, position: MapCoordinates, options?: MapMarkerOptions);
}