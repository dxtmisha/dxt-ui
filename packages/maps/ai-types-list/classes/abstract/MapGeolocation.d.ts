// md5:3790599ec1d262a1e24eb32634778630 true
import { type ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Minimal places service contract for reverse geocoding. @keywords places service geolocation reverse geocode */
export interface MapGeolocationPlacesService<Place> {
    /** Finds the place at given coordinates. @keywords reverse geocode coordinates place */
    reverseGeocode: (coordinates: MapCoordinates, options?: PlaceReverseGeocodeOptions) => Promise<Place>;
}
/** Provider-independent browser geolocation helper with caching, in-flight deduplication, and position watching. @keywords geolocation browser coordinates cache watch position */
export declare class MapGeolocation<RawPlace, Place extends PlaceAbstract<RawPlace>> {
    /** Creates a geolocation helper with optional places service and error center. @keywords constructor geolocation places error center */
    constructor(placesService?: MapGeolocationPlacesService<Place> | undefined, errorCenter?: ErrorCenterInstance);
    /** Checks whether browser geolocation API is available in the current runtime. @keywords support availability geolocation api */
    isSupported(): boolean;
    /** Returns current user coordinates; concurrent calls share one browser request. @keywords coordinates current position geolocation */
    getCoordinates(options?: MapGeolocationOptions): Promise<MapCoordinates | undefined>;
    /** Returns the resolved place at the user's current position; requires a places service. @keywords place reverse geocode current position */
    getPlace(options?: MapGeolocationOptions): Promise<Place | undefined>;
    /** Clears cached coordinates and place data, and stops any active watch subscription. @keywords reset clear cache stop watch */
    reset(): this;
    /** Stops an active position watch subscription. @keywords clear watch stop position */
    clearWatch(): this;
    /** Subscribes to live position updates and invalidates cached place when coordinates change. @keywords watch position live updates listener */
    watchPosition(listener: (coordinates: MapCoordinates) => void, options?: MapGeolocationOptions): () => void;
}