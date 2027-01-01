// md5:dd943fac938ccd808ed51e91d5ceb138 true
/** Goong Maps (Vietnam) REST API places search and geocoding service. @keywords Goong, places, geocoding, search, Vietnam, maps */
export declare class GoongPlacesService extends PlacesServiceAbstract<GoongRawPlace, GoongPlace> {
    /** Creates a Goong Places service. @keywords constructor, Goong, Google loader, normalization rules, error center */
    constructor(loader: GoongMapLoader, rules?: PlaceRulesContract<GoongPlace>, errorCenter?: ErrorCenterInstance);
}