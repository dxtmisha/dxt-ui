// md5:512403df30410eb5e13e82049245c6b8 true
import type { ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Interactive 2GIS MapGL JS map view. @keywords 2GIS map MapGL view interactive map instance */
export declare class TwoGisMapView extends MapViewAbstract<TwoGisMapInstance, TwoGisMapMarker> {
    /** Creates a 2GIS MapGL view bound to a container element. @keywords constructor create 2GIS map view loader options */
    constructor(loader: TwoGisMapLoader, element?: HTMLElement, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
}