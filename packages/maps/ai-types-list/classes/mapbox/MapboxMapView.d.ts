// md5:2107ef7af05f95f6b2b5564b7573079c true
import type { ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Interactive Mapbox GL JS map view component. @keywords mapbox map view interactive map gl js */
export declare class MapboxMapView extends VectorMapViewAbstract {
    /** Creates a Mapbox map view instance bound to a container element. @keywords constructor init mapbox map view */
    constructor(loader: MapboxMapLoader, element?: HTMLElement, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
}