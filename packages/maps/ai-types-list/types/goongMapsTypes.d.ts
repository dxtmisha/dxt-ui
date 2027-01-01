// md5:11ed9df983dd7327cf58947b85c2ff89 true
/** Loader options for Goong Maps (Vietnam). @keywords goong maps loader options apiKey tiles */
export interface GoongMapLoaderOptions extends MapLoaderOptions {
    /** Goong REST API key. @keywords goong api key auth */
    readonly apiKey: string;
    /** Optional Goong map tiles key; defaults to apiKey. @keywords goong tiles key */
    readonly mapTilesKey?: string;
    /** Optional Goong REST API base URL. @keywords goong rest url endpoint */
    readonly restUrl?: string;
}
/** Address component returned by Goong API. @keywords goong address component */
export interface GoongAddressComponent {
    readonly long_name?: string;
    readonly short_name?: string;
}
/** Raw place result from Goong Place Detail / Geocode API. @keywords goong place raw result */
export interface GoongRawPlace {
    readonly place_id?: string;
    readonly name?: string;
    readonly formatted_address?: string;
    readonly geometry?: {
        readonly location?: {
            readonly lat?: number;
            readonly lng?: number;
        };
    };
    readonly compound?: {
        readonly district?: string;
        readonly commune?: string;
        readonly province?: string;
    };
    readonly address_components?: readonly GoongAddressComponent[];
    readonly types?: readonly string[];
}
/** Envelope returned by Goong AutoComplete API. @keywords goong autocomplete response envelope */
export interface GoongAutocompleteResponse {
    readonly status?: string;
    readonly error_message?: string;
    readonly predictions?: readonly {
        readonly place_id?: string;
        readonly description?: string;
        readonly structured_formatting?: {
            readonly main_text?: string;
            readonly secondary_text?: string;
        };
        readonly types?: readonly string[];
    }[];
}
/** Envelope returned by Goong Place Detail API. @keywords goong place detail response envelope */
export interface GoongPlaceDetailResponse {
    readonly status?: string;
    readonly error_message?: string;
    readonly result?: GoongRawPlace;
}
/** Envelope returned by Goong Geocode API. @keywords goong geocode response envelope */
export interface GoongGeocodeResponse {
    readonly status?: string;
    readonly error_message?: string;
    readonly results?: readonly GoongRawPlace[];
}