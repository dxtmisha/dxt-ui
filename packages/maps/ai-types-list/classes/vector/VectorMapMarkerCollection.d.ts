// md5:d17fa3057f324e5843c7bd5a5bce42fd true
/** Marker collection shared by Vector GL map providers: Mapbox GL, Goong JS, and Vietmap GL. @keywords marker collection vector map mapbox goong vietmap markers */
export declare class VectorMapMarkerCollection extends MapMarkerCollectionAbstract<VectorMapInstance, VectorMapMarker> {
  /** Creates a marker collection bound to a Vector GL SDK and map instance. @keywords constructor create marker collection vector sdk map instance */
  constructor(sdk: VectorMapSdk, map: VectorMapInstance);
}