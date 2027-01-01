// md5:b03ebc6dc50012164887773a3fdfd68e true
/** Marker implementation shared by Vector GL map providers (Mapbox GL, Goong JS, Vietmap GL). @keywords marker vector-gl mapbox goong vietmap */
export declare class VectorMapMarker extends MapMarkerAbstract<VectorMapInstance, VectorMapMarkerInstance> {
    /** Creates a Vector GL marker bound to a provider SDK map instance. @keywords constructor marker create vector-gl */
    constructor(sdk: VectorMapSdk, id: string, map: VectorMapInstance, position: MapCoordinates, options?: MapMarkerOptions);
}