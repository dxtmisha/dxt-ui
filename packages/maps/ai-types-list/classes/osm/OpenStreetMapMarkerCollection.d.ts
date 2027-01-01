// md5:8121a9bd856f994b3b990cf9ea3c7f4f true
/** Marker collection for OpenStreetMap (Leaflet). @keywords openstreetmap osm leaflet markers collection map */
export declare class OpenStreetMapMarkerCollection extends MapMarkerCollectionAbstract<OpenStreetMapInstance, OpenStreetMapMarker> {
    /** Creates a marker collection bound to the given Leaflet SDK and map instance. @keywords constructor openstreetmap leaflet markers sdk map */
    constructor(sdk: OpenStreetMapSdk, map: OpenStreetMapInstance);
}