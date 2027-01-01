// md5:601f55e4c6e4e1e33149818d15d9baa0 true
import type { ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Google Maps map rendered into a DOM element; the container requires a non-zero height. @keywords GoogleMapView google maps view container DOM element */
export declare class GoogleMapView extends MapViewAbstract<google.maps.Map, GoogleMapMarker> {
    /** Creates a Google Maps view bound to a DOM container element. @keywords constructor init loader element options errorCenter */
    constructor(loader: GoogleMapLoader, element: HTMLElement | undefined, options: GoogleMapViewOptions, errorCenter?: ErrorCenterInstance);
}