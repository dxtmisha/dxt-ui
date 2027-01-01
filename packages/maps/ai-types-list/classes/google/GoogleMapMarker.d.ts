// md5:766193a2c39c34ea3db120b0c19e4785 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Google Maps marker using `AdvancedMarkerElement`; opens a safe DOM `InfoWindow` when `description` is provided. @keywords google maps marker advanced marker info window */
export declare class GoogleMapMarker extends MapMarkerAbstract<google.maps.Map, google.maps.marker.AdvancedMarkerElement> {
    /** Creates a Google Maps marker. @keywords constructor marker google maps */
    constructor(loader: GoogleMapLoader, id: string, map: google.maps.Map, position: MapCoordinates, options?: MapMarkerOptions, errorCenter?: ErrorCenterInstance);
    /** Removes the marker and cancels pending async InfoWindow/marker initialization. @keywords remove delete marker info window */
    remove(): this;
}