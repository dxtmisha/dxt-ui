// md5:b9a3708592dca303f054621e8db3bd08 true
/** Interactive OpenStreetMap view powered by Leaflet JS. @keywords OpenStreetMap, Leaflet, map, view */
export declare class OpenStreetMapView extends MapViewAbstract<OpenStreetMapInstance, OpenStreetMapMarker> {
    /** Creates an OpenStreetMap view instance. @keywords constructor, OpenStreetMap, Leaflet */
    constructor(loader: OpenStreetMapLoader, element?: HTMLElement, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
}