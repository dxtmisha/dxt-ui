// md5:a251726ec0ff748b6e05c7456dac2d79 true
export declare class TwoGisPlacesService extends PlacesServiceAbstract<TwoGisCatalogItem, TwoGisPlace> {
  /** Creates a places and geocoding service backed by the 2GIS Catalog API 3.0. @keywords places geocoding 2GIS constructor */
  constructor(loader: TwoGisMapLoader, rules?: PlaceRulesContract<TwoGisPlace>, errorCenter?: ErrorCenterInstance);
}