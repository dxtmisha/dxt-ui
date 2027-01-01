// md5:a06cc1953cddfb94f69030f4634b4ed8 true
/** Loader options for Yandex Maps v3, Geocoder, and Geosuggest. @keywords yandex maps loader options api key geocoder suggest */
export interface YandexMapLoaderOptions extends MapLoaderOptions {
    readonly apiKey: string;
    readonly geocoderApiKey?: string;
    readonly suggestApiKey?: string;
    readonly geocoderUrl?: string;
    readonly suggestUrl?: string;
}
/** Minimal Yandex Maps v3 map instance. @keywords yandex map instance center zoom bounds location */
export interface YandexMapInstance {
    readonly center: readonly [number, number];
    readonly zoom: number;
    readonly bounds?: readonly [readonly [number, number], readonly [number, number]];
    setLocation: (location: Record<string, unknown>) => void;
    addChild: (child: unknown) => void;
    removeChild: (child: unknown) => void;
    update: (options: Record<string, unknown>) => void;
    destroy: () => void;
}
/** Minimal Yandex Maps v3 marker instance. @keywords yandex marker instance update */
export interface YandexMarkerInstance {
    update: (props: Record<string, unknown>) => void;
}
/** Minimal Yandex Maps v3 SDK namespace. @keywords yandex maps sdk namespace YMap marker features listener */
export interface YandexMapsSdk {
    ready: Promise<void>;
    YMap: new (element: HTMLElement, options: Record<string, unknown>) => YandexMapInstance;
    YMapDefaultSchemeLayer: new (options?: Record<string, unknown>) => unknown;
    YMapDefaultFeaturesLayer: new (options?: Record<string, unknown>) => unknown;
    YMapMarker: new (props: Record<string, unknown>, element: HTMLElement) => YandexMarkerInstance;
    YMapListener: new (props: Record<string, unknown>) => unknown;
    YMapFeature: new (props: Record<string, unknown>) => unknown;
    YMapControls?: new (props: Record<string, unknown>) => {
        addChild: (child: unknown) => unknown;
    };
}
/** Address component returned by Yandex Geocoder. @keywords yandex geocoder address component kind name */
export interface YandexAddressComponent {
    readonly kind?: string;
    readonly name?: string;
}
/** Raw GeoObject returned by Yandex Geocoder 1.x. @keywords yandex geocoder geoobject point metadata address */
export interface YandexGeoObject {
    readonly name?: string;
    readonly description?: string;
    readonly uri?: string;
    readonly Point?: {
        readonly pos?: string;
    };
    readonly boundedBy?: {
        readonly Envelope?: {
            readonly lowerCorner?: string;
            readonly upperCorner?: string;
        };
    };
    readonly metaDataProperty?: {
        readonly GeocoderMetaData?: {
            readonly id?: string;
            readonly kind?: string;
            readonly text?: string;
            readonly Address?: {
                readonly country_code?: string;
                readonly formatted?: string;
                readonly postal_code?: string;
                readonly Components?: readonly YandexAddressComponent[];
            };
        };
    };
}
/** Envelope returned by Yandex Geocoder 1.x. @keywords yandex geocoder response envelope GeoObjectCollection */
export interface YandexGeocoderResponse {
    readonly response?: {
        readonly GeoObjectCollection?: {
            readonly featureMember?: readonly {
                readonly GeoObject?: YandexGeoObject;
            }[];
        };
    };
}
/** Suggestion result item from Yandex Geosuggest v1. @keywords yandex geosuggest suggestion result title subtitle address */
export interface YandexSuggestResult {
    readonly title?: {
        readonly text?: string;
    };
    readonly subtitle?: {
        readonly text?: string;
    };
    readonly tags?: readonly string[];
    readonly uri?: string;
    readonly address?: {
        readonly formatted_address?: string;
        readonly component?: readonly {
            readonly name?: string;
            readonly kind?: readonly string[];
        }[];
    };
}
/** Envelope returned by Yandex Geosuggest v1. @keywords yandex geosuggest response envelope results */
export interface YandexSuggestResponse {
    readonly results?: readonly YandexSuggestResult[];
}