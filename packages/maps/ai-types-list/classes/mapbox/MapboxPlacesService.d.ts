// md5:3a21b565f99ddc096369b95aadf6deff true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Places and geocoding service powered by Mapbox Geocoding API v6. @keywords mapbox places geocoding search location */
export declare class MapboxPlacesService extends PlacesServiceAbstract<MapboxFeature, MapboxPlace> {
    /** Creates a Mapbox places service. @keywords constructor mapbox places loader rules errorCenter */
    constructor(loader: MapboxMapLoader, rules?: PlaceRulesContract<MapboxPlace>, errorCenter?: ErrorCenterInstance);
}