// md5:129c1a6b4758f450cf48660ae8e917a6 true
export declare class GooglePlacesService extends PlacesServiceAbstract<google.maps.places.Place, GooglePlace> {
  /** Creates a Google Places service backed by the Google Maps loader. @keywords GooglePlacesService constructor places autocomplete geocoding */
  constructor(loader: GoogleMapLoader, rules?: PlaceRulesContract<GooglePlace>, errorCenter?: ErrorCenterInstance);
}