// md5:4f146bc9c7e2fa6bb2e3909e2815281b true
/** MapControlSearch design token properties. */
type MapControlSearchPropsToken = {
    disabled?: boolean;
};
/** Properties for the MapControlSearch component: debounced place autocomplete with provider, bounds, near/radius and prefix filters, plus optional map move and marker. @keywords map search autocomplete places input query */
export type MapControlSearchPropsBasic<InputPlace extends InputPlacePropsBasic = InputPlacePropsBasic, Icon extends IconPropsBasic = IconPropsBasic> = InputPlacePropsInclude<InputPlace> & ModelProps<InputPlaceValue> & ModelPropsPlace & ModelPropsCoordinates & TextMapSearchPropsInclude & {
    /** Controlled search text or selected place value. */
    value?: InputPlaceValue;
    /** Input placeholder override (defaults to localized textMapSearch). */
    placeholder?: string;
    /** Leading search icon. */
    iconSearch?: IconValue<Icon>;
    /** Target geographic entity kind for value extraction. */
    placeType?: PlaceType;
    /** Restrict provider query strictly to `placeType` when supported (defaults to false for free map search). */
    strict?: boolean;
    /** Hidden country name prepended to server query. */
    country?: string;
    /** ISO 3166-1 alpha-2 country code filter. */
    countryCode?: string;
    /** Hidden region or province name prepended to server query. */
    region?: string;
    /** Hidden city name prepended to server query. */
    city?: string;
    /** Additional custom hidden prefix string or list. */
    queryPrefix?: string | readonly string[];
    /** Explicit map places service instance. */
    placesService?: PlacesServiceContract;
    /** Map provider name override (defaults to parent Map provider). */
    provider?: MapProviderName;
    /** ISO country code override used for MapConfig provider resolution. */
    providerCountryCode?: string;
    /** Optional place normalization rules. */
    rules?: MapPlaceRulesInput;
    /** Response language override. */
    language?: string;
    /** Reference point for biasing suggestions (defaults to parent Map center). */
    near?: MapCoordinates;
    /** Bias radius in meters around `near`. */
    radius?: number;
    /** Rectangular bounds filter. */
    bounds?: MapBounds;
    /** Maximum number of autocomplete suggestions. */
    limit?: number;
    /** Minimum character count to trigger autocomplete. */
    minQuery?: number;
    /** Debounce delay in milliseconds. */
    delay?: number;
    /** Whether selecting a place moves the parent map viewport. */
    moveMap?: boolean;
    /** Target zoom level applied when moving the map (defaults to smart zoom by placeType). */
    zoom?: MapZoom;
    /** Whether to display a temporary marker at the found location. */
    showMarker?: boolean;
    /** Marker identifier used when `showMarker` is enabled. */
    markerId?: string;
    /** Whether to display clear button inside search input. */
    clearable?: boolean;
    /** Disabled state. */
    disabled?: boolean;
};
export type MapControlSearchProps = MapControlSearchPropsBasic & MapControlSearchPropsToken;
/** Default property values for MapControlSearch. @keywords map search defaults */
export declare const defaultsMapControlSearch: {
    iconSearch: string;
    placeType: string;
    strict: boolean;
    minQuery: number;
    delay: number;
    moveMap: boolean;
    showMarker: boolean;
    markerId: string;
    clearable: boolean;
};