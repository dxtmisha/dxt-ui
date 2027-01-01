// md5:614ff8f1045b581ce0ba036c8a2f81ea true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Places search and geocoding service built on the OpenStreetMap Nominatim HTTP API. @keywords OpenStreetMap Nominatim geocoding places search service */
export declare class OpenStreetMapPlacesService extends PlacesServiceAbstract<OpenStreetMapNominatimResult, OpenStreetMapPlace> {
    /** Creates the service with a loader, optional normalization rules, and an error reporter. @keywords constructor loader rules errorCenter */
    constructor(loader: OpenStreetMapLoader, rules?: PlaceRulesContract<OpenStreetMapPlace>, errorCenter?: ErrorCenterInstance);
}