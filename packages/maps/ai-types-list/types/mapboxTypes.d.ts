// md5:fe5dbbcc93cf64d7717b699c2a92cd74 true
/** Loader options for Mapbox GL JS and Geocoding API v6. @note `version` does not alter the default `v3.9.4` CDN URLs unless `scriptUrl`/`styleUrl` are explicitly provided. @keywords mapbox loader options apiKey geocoding cdn */
export interface MapboxLoaderOptions extends MapLoaderOptions {
    readonly apiKey: string;
    readonly geocodingUrl?: string;
}
export interface MapboxContextEntry {
    readonly name?: string;
    readonly country_code?: string;
    readonly region_code?: string;
}
/** GeoJSON feature from Mapbox Geocoding v6 with coordinates, bbox and structured address context. @keywords mapbox geocoding feature geojson coordinates bbox context address */
export interface MapboxFeature {
    readonly id?: string;
    readonly type?: string;
    readonly geometry?: {
        readonly type?: string;
        readonly coordinates?: readonly [
            number,
            number
        ];
    };
    readonly properties?: {
        readonly mapbox_id?: string;
        readonly feature_type?: string;
        readonly full_address?: string;
        readonly name?: string;
        readonly name_preferred?: string;
        readonly place_formatted?: string;
        readonly bbox?: readonly [
            number,
            number,
            number,
            number
        ];
        readonly context?: {
            readonly country?: MapboxContextEntry;
            readonly region?: MapboxContextEntry;
            readonly place?: MapboxContextEntry;
            readonly locality?: MapboxContextEntry;
            readonly district?: MapboxContextEntry;
            readonly neighborhood?: MapboxContextEntry;
            readonly street?: MapboxContextEntry;
            readonly address?: {
                readonly address_number?: string;
                readonly street_name?: string;
            };
            readonly postcode?: MapboxContextEntry;
        };
    };
}
export interface MapboxGeocodingResponse {
    readonly features?: readonly MapboxFeature[];
}