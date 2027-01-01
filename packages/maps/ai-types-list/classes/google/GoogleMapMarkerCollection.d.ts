// md5:d0531fd61d2191d94caebeac17d49559 true
/** Collection of all markers attached to a Google map. @keywords google map markers collection */
export declare class GoogleMapMarkerCollection extends MapMarkerCollectionAbstract<google.maps.Map, GoogleMapMarker> {
    /** Creates a collection of Google map markers. @keywords constructor init markers */
    constructor(loader: GoogleMapLoader, map: google.maps.Map, errorCenter?: ErrorCenterInstance | undefined);
}