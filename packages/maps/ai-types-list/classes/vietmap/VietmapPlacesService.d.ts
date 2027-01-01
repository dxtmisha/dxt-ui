// md5:577d66460a66c0a732553dc2d96adcc7 true
/** Places and geocoding service built on Vietmap (Vietnam) REST API v3. @keywords vietmap places geocoding search locations api */
export declare class VietmapPlacesService extends PlacesServiceAbstract<VietmapRawPlace, VietmapPlace> {
    /** Creates a Vietmap places service instance. @keywords constructor init vietmap places service */
    constructor(loader: VietmapMapLoader, rules?: PlaceRulesContract<VietmapPlace>, errorCenter?: ErrorCenterInstance);
}