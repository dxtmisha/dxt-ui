// md5:4f495106751d6545da5cc728062a44ad true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Places and geocoding service built on AMap (Gaode) REST API v3; automatically converts coordinates between GCJ-02 and the loader's public coordinate system. @keywords amap places geocoding rest api coordinate conversion gcj-02 */
export declare class AmapPlacesService extends PlacesServiceAbstract<AmapRawPlace, AmapPlace> {
    /** Creates an AMap places service using a loader, optional normalization rules, and an error reporting instance. @keywords constructor init amap places service */
    constructor(loader: AmapMapLoader, rules?: PlaceRulesContract<AmapPlace>, errorCenter?: ErrorCenterInstance);
}