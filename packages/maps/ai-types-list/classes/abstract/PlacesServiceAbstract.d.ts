// md5:820e3de2de9d5a3f7f057fb71b75c3b3 true
/** Abstract service for places: autocomplete, place details, geocoding, reverse geocoding and nearby search. Provider failures are reported to ErrorCenter and return empty results. @keywords places service autocomplete geocode reverse-geocode nearby search address city country region */
export declare abstract class PlacesServiceAbstract<RawPlace, Place extends PlaceAbstract<RawPlace>> {
    /** Creates a places service instance with rules and error center. @keywords constructor init rules error-center */
    constructor(rules?: PlaceRulesContract<Place> | undefined, errorCenter?: ErrorCenterInstance);
    /** Loads full place details by provider identifier. @keywords place details by-id lookup */
    getPlaceById(placeId: string, options?: PlaceDetailsOptions): Promise<Place>;
    /** Returns lightweight autocomplete suggestions for partial user input. @keywords autocomplete suggestions input */
    autocomplete(query: string, options?: PlaceAutocompleteOptions): Promise<PlaceSuggestion[]>;
    /** Converts an address string into geographic coordinates. @keywords geocode address coordinates */
    geocode(address: string, options?: PlaceAddressSearchOptions): Promise<MapCoordinates | undefined>;
    /** Finds the place located at the provided coordinates. @keywords reverse-geocode coordinates place */
    reverseGeocode(coordinates: MapCoordinates, options?: PlaceReverseGeocodeOptions): Promise<Place>;
    /** Returns unique formatted addresses for partial input. @keywords search addresses formatted unique */
    searchAddresses(query: string, options?: PlaceAddressSearchOptions): Promise<string[]>;
    /** Returns unique city names for partial input. @keywords search cities names unique */
    searchCities(query: string, options?: PlaceSearchOptions): Promise<string[]>;
    /** Returns unique country names for partial input. @keywords search countries names unique */
    searchCountries(query: string, options?: PlaceSearchOptions): Promise<string[]>;
    /** Searches for places near the given coordinates. @keywords search nearby coordinates places */
    searchNearby(coordinates: MapCoordinates, options?: PlaceNearbySearchOptions): Promise<Place[]>;
    /** Searches for full places matching partial text input. @keywords search places full input */
    searchPlaces(query: string, options?: PlaceAddressSearchOptions): Promise<Place[]>;
    /** Returns unique region names for partial input. @keywords search regions names unique */
    searchRegions(query: string, options?: PlaceSearchOptions): Promise<string[]>;
}