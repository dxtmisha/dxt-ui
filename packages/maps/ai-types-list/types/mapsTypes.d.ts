// md5:38a44d5f960f0400ebbdd170ff5574f8 true
/** Supported map providers. @keywords map provider google openstreetmap mapbox yandex twoGis amap baidu goong vietmap */
export declare enum MapProvider {
    google = "google",
    openStreetMap = "openStreetMap",
    mapbox = "mapbox",
    yandex = "yandex",
    twoGis = "twoGis",
    amap = "amap",
    baidu = "baidu",
    goong = "goong",
    vietmap = "vietmap"
}
export type MapCoordinateSystem = 'wgs84' | 'gcj02' | 'bd09';
export interface MapCoordinates {
    readonly latitude: number;
    readonly longitude: number;
}
export interface MapBounds {
    readonly northeast: MapCoordinates;
    readonly southwest: MapCoordinates;
}
export interface MapPadding {
    readonly top?: number;
    readonly right?: number;
    readonly bottom?: number;
    readonly left?: number;
}
/** Semantic map zoom level presets. @keywords zoom level world continent country region city district street building */
export declare enum MapZoomLevel {
    world = "world",
    continent = "continent",
    country = "country",
    region = "region",
    city = "city",
    district = "district",
    street = "street",
    building = "building"
}
export type MapZoom = MapZoomLevel | number;
export type MapType = 'roadmap' | 'satellite' | 'hybrid' | 'terrain';
export type MapTheme = 'light' | 'dark';
export type PlaceType = 'country' | 'region' | 'city' | 'district' | 'street' | 'address' | 'pointOfInterest';
/** Options for connecting a map SDK. @keywords map sdk loader api key script timeout nonce */
export interface MapLoaderOptions {
    /** API key. */
    readonly apiKey?: string;
    /** Language code; defaults to current. */
    readonly language?: string;
    /** Country code for region bias; defaults to current. */
    readonly region?: string;
    /** SDK version channel. */
    readonly version?: string;
    /** Custom SDK script URL. */
    readonly scriptUrl?: string;
    /** Custom SDK stylesheet URL. */
    readonly styleUrl?: string;
    /** Load timeout in milliseconds. */
    readonly timeout?: number;
    /** CSP nonce for injected tags. */
    readonly nonce?: string;
}
/** Options for loading an external script or stylesheet. @keywords script loader stylesheet timeout nonce async */
export interface MapScriptLoadOptions {
    /** Load timeout in milliseconds. */
    readonly timeout?: number;
    /** CSP nonce attribute. */
    readonly nonce?: string;
    /** Load script asynchronously. */
    readonly async?: boolean;
}
/** Visibility options for built-in map controls. @keywords map controls zoom fullscreen scale mapType */
export interface MapControlsOptions {
    /** Zoom buttons. */
    readonly zoom?: boolean;
    /** Fullscreen toggle. */
    readonly fullscreen?: boolean;
    /** Scale bar. */
    readonly scale?: boolean;
    /** Map type switcher. */
    readonly mapType?: boolean;
}
/** Options for a map view. @keywords map view center zoom mapType theme style interactive controls marker */
export interface MapViewOptions {
    /** Initial center. */
    readonly center?: MapCoordinates;
    /** Initial zoom level. */
    readonly zoom?: MapZoom;
    /** Minimum allowed zoom level. */
    readonly minZoom?: number;
    /** Maximum allowed zoom level. */
    readonly maxZoom?: number;
    /** Base map layer type. */
    readonly mapType?: MapType;
    /** Visual color theme. */
    readonly theme?: MapTheme;
    /** Provider style URL or identifier. */
    readonly style?: string;
    /** Whether pan and zoom interactions are enabled. */
    readonly interactive?: boolean;
    /** Visibility of built-in controls. */
    readonly controls?: MapControlsOptions;
    /** Whether to create the main marker at the center. */
    readonly showMainMarker?: boolean;
    /** Whether a click moves the main marker. */
    readonly moveMarkerOnClick?: boolean;
}
/** Snapshot of the current map viewport. @keywords viewport center zoom bounds */
export interface MapViewportState {
    /** Center coordinates. */
    readonly center: MapCoordinates;
    /** Numeric zoom level. */
    readonly zoom: number;
    /** Visible bounding box, if available. */
    readonly bounds?: MapBounds;
}
/** Map click event payload. @keywords map click event coordinates */
export interface MapClickEvent {
    /** Clicked coordinates. */
    readonly coordinates: MapCoordinates;
}
/** Custom marker icon configuration. @keywords marker icon url width height anchor */
export interface MapMarkerIcon {
    /** Icon image URL. */
    readonly url: string;
    /** Width in pixels. */
    readonly width?: number;
    /** Height in pixels. */
    readonly height?: number;
    /** Horizontal anchor offset in pixels. */
    readonly anchorX?: number;
    /** Vertical anchor offset in pixels. */
    readonly anchorY?: number;
}
/** Marker configuration options. @keywords marker id title description label icon color draggable zIndex onClick onDragEnd */
export interface MapMarkerOptions {
    /** Stable marker identifier. */
    readonly id?: string;
    /** Tooltip or accessible title. */
    readonly title?: string;
    /** Plain text popup description. */
    readonly description?: string;
    /** Short label rendered on the marker. */
    readonly label?: string;
    /** Custom icon. */
    readonly icon?: MapMarkerIcon;
    /** Accent color of the default marker. */
    readonly color?: string;
    /** Whether the marker can be dragged. */
    readonly draggable?: boolean;
    /** Stacking order. */
    readonly zIndex?: number;
    /** Click callback. */
    readonly onClick?: () => void;
    /** Drag end callback. */
    readonly onDragEnd?: (coordinates: MapCoordinates) => void;
}
/** Polyline overlay options. @keywords polyline line overlay color weight opacity dashed */
export interface MapPolylineOptions {
    /** Optional identifier. */
    readonly id?: string;
    /** Stroke color. */
    readonly color?: string;
    /** Stroke width in pixels. */
    readonly weight?: number;
    /** Stroke opacity from 0 to 1. */
    readonly opacity?: number;
    /** Draw as a dashed line. */
    readonly dashed?: boolean;
}
/** Polygon overlay options. @keywords polygon overlay stroke fill */
export interface MapPolygonOptions {
    /** Optional identifier. */
    readonly id?: string;
    /** Stroke color. */
    readonly strokeColor?: string;
    /** Stroke width in pixels. */
    readonly strokeWeight?: number;
    /** Stroke opacity from 0 to 1. */
    readonly strokeOpacity?: number;
    /** Fill color. */
    readonly fillColor?: string;
    /** Fill opacity from 0 to 1. */
    readonly fillOpacity?: number;
}
/** Circle overlay options. @keywords circle overlay stroke fill */
export interface MapCircleOptions {
    /** Optional identifier. */
    readonly id?: string;
    /** Stroke color. */
    readonly strokeColor?: string;
    /** Stroke width in pixels. */
    readonly strokeWeight?: number;
    /** Stroke opacity from 0 to 1. */
    readonly strokeOpacity?: number;
    /** Fill color. */
    readonly fillColor?: string;
    /** Fill opacity from 0 to 1. */
    readonly fillOpacity?: number;
}
/** Handle for a rendered map overlay. @keywords overlay handle remove */
export interface MapOverlayHandle {
    /** Overlay identifier. */
    readonly id: string;
    /** Removes the overlay from the map. */
    remove: () => void;
}
/** Serializable snapshot of place data. @keywords place data id name address country region city district street postal coordinates bounds types */
export interface MapPlaceData {
    readonly id: string;
    readonly name: string;
    readonly formattedAddress: string;
    readonly country: string;
    readonly countryCode: string;
    readonly region: string;
    readonly city: string;
    readonly district: string;
    readonly street: string;
    readonly houseNumber: string;
    readonly postalCode: string;
    readonly coordinates?: MapCoordinates;
    readonly bounds?: MapBounds;
    readonly types: readonly string[];
}
/** Lightweight autocomplete suggestion. @keywords place suggestion autocomplete id title subtitle fullText types coordinates */
export interface PlaceSuggestion {
    /** Provider place identifier. */
    readonly id: string;
    /** Primary display text. */
    readonly title: string;
    /** Secondary display text. */
    readonly subtitle: string;
    /** Combined display text. */
    readonly fullText: string;
    /** Entity types reported by the provider. */
    readonly types?: readonly string[];
    /** Coordinates when provided in suggestions. */
    readonly coordinates?: MapCoordinates;
}
/** Options for searching countries, regions, or cities. @keywords place search country region city limit language near radius bounds */
export interface PlaceSearchOptions {
    /** Country ISO 3166-1 alpha-2 filter. */
    readonly countryCode?: string;
    /** Restrict results to the searched entity kind. */
    readonly strict?: boolean;
    /** Maximum number of results. */
    readonly limit?: number;
    /** Response language override. */
    readonly language?: string;
    /** Reference point for result bias. */
    readonly near?: MapCoordinates;
    /** Search radius in meters around near. */
    readonly radius?: number;
    /** Bounding box filter. */
    readonly bounds?: MapBounds;
}
/** Options for address search. @keywords place address search country city limit language near radius bounds */
export interface PlaceAddressSearchOptions {
    /** Country ISO 3166-1 alpha-2 filter. */
    readonly countryCode?: string;
    /** City name narrowing the search. */
    readonly city?: string;
    /** Maximum number of results. */
    readonly limit?: number;
    /** Response language override. */
    readonly language?: string;
    /** Reference point for result bias. */
    readonly near?: MapCoordinates;
    /** Search radius in meters around near. */
    readonly radius?: number;
    /** Bounding box filter. */
    readonly bounds?: MapBounds;
}
/** Options for an autocomplete query. @keywords place autocomplete country type city limit language near radius bounds */
export interface PlaceAutocompleteOptions {
    /** Country ISO 3166-1 alpha-2 filter. */
    readonly countryCode?: string;
    /** Place type filter. */
    readonly type?: PlaceType;
    /** City name narrowing the search. */
    readonly city?: string;
    /** Maximum number of suggestions. */
    readonly limit?: number;
    /** Response language override. */
    readonly language?: string;
    /** Reference point for suggestion bias. */
    readonly near?: MapCoordinates;
    /** Search radius in meters around near. */
    readonly radius?: number;
    /** Bounding box filter. */
    readonly bounds?: MapBounds;
}
/** Options for loading full place details. @keywords place details language */
export interface PlaceDetailsOptions {
    /** Response language override. */
    readonly language?: string;
}
/** Options for reverse geocoding. @keywords reverse geocode language */
export interface PlaceReverseGeocodeOptions {
    /** Response language override. */
    readonly language?: string;
}
/** Options for nearby place search. @keywords nearby place search radius query limit language */
export interface PlaceNearbySearchOptions {
    /** Search radius in meters. */
    readonly radius?: number;
    /** Optional text query or keyword. */
    readonly query?: string;
    /** Maximum number of results. */
    readonly limit?: number;
    /** Response language override. */
    readonly language?: string;
}
export type PlaceRuleMatch = string | readonly string[] | RegExp;
/** Conditions matched against place fields. @keywords place rule conditions country region city district postal */
export interface PlaceRuleConditions {
    readonly country?: PlaceRuleMatch;
    readonly countryCode?: PlaceRuleMatch;
    readonly region?: PlaceRuleMatch;
    readonly city?: PlaceRuleMatch;
    readonly district?: PlaceRuleMatch;
    readonly postalCode?: PlaceRuleMatch;
}
/** New values for place fields. @keywords place rule override fields */
export interface PlaceRuleOverride {
    country?: string;
    countryCode?: string;
    region?: string;
    city?: string;
    district?: string;
    street?: string;
    houseNumber?: string;
    postalCode?: string;
    formattedAddress?: string;
}
/** Rule that rewrites fields of matching places. @keywords place rule polygon verify override */
export interface PlaceRule<Place> extends PlaceRuleConditions {
    /** Area the place must be located in. */
    readonly polygon?: readonly MapCoordinates[];
    /** Custom condition. */
    readonly verify?: (place: Place) => boolean;
    /** New field values or a function that changes the place. */
    readonly override?: PlaceRuleOverride | ((place: Place) => void);
}
/** Additional countries searched alongside the requested country. @keywords secondary countries countryCode */
export interface PlaceSecondaryCountries {
    /** Primary country code. */
    readonly countryCode: PlaceRuleMatch;
    /** Additional country codes. */
    readonly secondaryCountryCodes: readonly string[];
}
/** Rules applied for a user's country. @keywords place rule set userCountryCode rules secondaryCountries */
export interface PlaceRuleSet<Place> {
    /** User country code. */
    readonly userCountryCode: string;
    /** Rules for the country. */
    readonly rules?: readonly PlaceRule<Place>[];
    /** Additional countries searched alongside the user country. */
    readonly secondaryCountries?: readonly PlaceSecondaryCountries[];
}
/** Browser geolocation options. @keywords geolocation enableHighAccuracy timeout maximumAge force */
export interface MapGeolocationOptions {
    /** Request high-accuracy position. */
    readonly enableHighAccuracy?: boolean;
    /** Timeout in milliseconds. */
    readonly timeout?: number;
    /** Maximum cached age in milliseconds. */
    readonly maximumAge?: number;
    /** Bypass the in-memory cache and request a fresh position. */
    readonly force?: boolean;
}