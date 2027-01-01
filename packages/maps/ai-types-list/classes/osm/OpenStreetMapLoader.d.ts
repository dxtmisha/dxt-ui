// md5:3efa768bc4a95cf9840b084d3ad75ec9 true
/** Default Nominatim API base URL. @keywords osm nominatim url default endpoint */
export declare const DEFAULT_OSM_NOMINATIM_URL = "https://nominatim.openstreetmap.org/";
/** Loader for OpenStreetMap maps powered by Leaflet JS and Nominatim geocoding; requires no API key. @keywords openstreetmap osm leaflet map loader geocoding */
export declare class OpenStreetMapLoader extends MapLoaderAbstract<OpenStreetMapSdk, OpenStreetMapLoaderOptions> {
    /** Creates an OpenStreetMap loader instance with optional configuration and error center. @keywords constructor openstreetmap osм loader options */
    constructor(options?: OpenStreetMapLoaderOptions, errorCenter?: ErrorCenterInstance);
    /** Returns the Nominatim base URL, falling back to the default endpoint when unset, empty, or unsafe. @keywords nominatim url geocoding base url */
    getNominatimUrl(): string;
}