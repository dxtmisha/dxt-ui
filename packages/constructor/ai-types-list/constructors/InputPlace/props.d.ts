// md5:d168281f138a17a2c500922b4793c7d3 true
type InputPlacePropsToken = {};
/** Basic properties of the InputPlace component. @keywords InputPlace props autocomplete map place geo */
export type InputPlacePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Field extends FieldPropsBasic = FieldPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, Menu extends MenuPropsBasic = MenuPropsBasic> = FieldPropsInclude<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress> & MenuPropsInclude<Menu> & ModelPropsPlace & ModelPropsCoordinates & TextNotFoundPropsInclude & TextSelectPlacePropsInclude & Omit<FieldBasicProps<InputPlaceValue>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** HTML input type. @keywords type input html */
    type?: 'text' | 'search';
    /** Target geographic entity kind. @keywords placeType geo entity */
    placeType?: PlaceType;
    /** Primary v-model mode ('string' emits a string; 'object' emits MapPlaceData). @keywords valueMode v-model */
    valueMode?: InputPlaceValueMode;
    /** Hidden country name prepended to the server query. @keywords country hidden query */
    country?: string;
    /** ISO 3166-1 alpha-2 country code filter. @keywords countryCode iso filter */
    countryCode?: string;
    /** Hidden region or province name prepended to the server query. @keywords region hidden query */
    region?: string;
    /** Hidden city name prepended to the server query and passed as a city option. @keywords city hidden query */
    city?: string;
    /** Hidden district name prepended to the server query. @keywords district hidden query */
    district?: string;
    /** Hidden street name prepended to the server query. @keywords street hidden query */
    street?: string;
    /** Additional hidden prefix string or list prepended before other context. @keywords queryPrefix hidden prefix */
    queryPrefix?: string | readonly string[];
    /** Separator joining hidden prefix segments with the user query. @keywords querySeparator separator */
    querySeparator?: string;
    /** Explicit places service instance. @keywords placesService service instance */
    placesService?: PlacesServiceContract;
    /** Map provider name override for service resolution. @keywords provider map override */
    provider?: MapProviderName;
    /** ISO country code override for MapConfig provider resolution. @keywords providerCountryCode country override */
    providerCountryCode?: string;
    /** Optional place normalization rules: PlaceRules, a single PlaceRuleSet, or an array. @keywords rules normalization place */
    rules?: MapPlaceRulesInput;
    /** Response language override. @keywords language locale */
    language?: string;
    /** Reference point for biasing suggestions. @keywords near coordinates bias */
    near?: MapCoordinates;
    /** Bias radius in meters around `near`. @keywords radius bias meters */
    radius?: number;
    /** Rectangular bounds filter. @keywords bounds filter area */
    bounds?: MapBounds;
    /** Maximum number of autocomplete suggestions. @keywords limit suggestions */
    limit?: number;
    /** Restrict provider query strictly to `placeType` when supported. @keywords strict placeType */
    strict?: boolean;
    /** Whether to load full place details via `getPlaceById` upon selection. @keywords fetchDetails details selection */
    fetchDetails?: boolean;
    /** Minimum character count to trigger an autocomplete query. @keywords minQuery characters */
    minQuery?: number;
    /** Debounce delay in milliseconds before querying the places service. @keywords delay debounce */
    delay?: number;
    /** Whether to re-open existing suggestions on input focus. @keywords openOnFocus focus suggestions */
    openOnFocus?: boolean;
};
export type InputPlaceProps = InputPlacePropsBasic & InputPlacePropsToken;
/** Default values for InputPlace properties. @keywords defaults input place */
export declare const defaultsInputPlace: {
    type: string;
    placeType: string;
    valueMode: string;
    querySeparator: string;
    fetchDetails: boolean;
    minQuery: number;
    delay: number;
    openOnFocus: boolean;
    autocomplete: string;
};