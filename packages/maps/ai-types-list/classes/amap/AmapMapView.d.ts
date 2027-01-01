// md5:7aae2144497098647c082f5c659be311 true
import type { ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Interactive AMap (Gaode / 高德地图) JS API 2.0 map view. @keywords AMap map view Gaode 高德地图 interactive map */
export declare class AmapMapView extends MapViewAbstract<AmapMapInstance, AmapMapMarker> {
    /** Creates the AMap map view instance. @keywords constructor init create AMap map */
    constructor(loader: AmapMapLoader, element?: HTMLElement, options?: MapViewOptions, errorCenter?: ErrorCenterInstance);
}