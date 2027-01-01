// md5:0e8399f194b7f0bf553b6429470459e2 true
import type { ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Places and geocoding service built on Yandex Geocoder 1.x and Geosuggest v1. @keywords yandex places geocoding geosuggest geocoder search */
export declare class YandexPlacesService extends PlacesServiceAbstract<YandexGeoObject, YandexPlace> {
    /** Creates the service with a Yandex Maps loader, optional normalization rules, and an error center. @keywords constructor initialize yandex places loader rules errorCenter */
    constructor(loader: YandexMapLoader, rules?: PlaceRulesContract<YandexPlace>, errorCenter?: ErrorCenterInstance);
}