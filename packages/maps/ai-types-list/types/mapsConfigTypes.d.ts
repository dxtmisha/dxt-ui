// md5:b7d1e42c897603e1c54c68841d1029b3 true
import type { ErrorCenterInstance } from '@dxtmisha/functional-basic';
/** Built-in map provider identifier (enum member or string literal). @keywords built-in provider name */
export type BuiltInMapProviderName = MapProvider | `${MapProvider}`;
/** Any map provider identifier: built-in or custom registered name. @keywords provider name */
export type MapProviderName = BuiltInMapProviderName | (string & {});
/** Options for a custom map provider. @keywords custom provider options */
export type CustomMapProviderOptions = MapLoaderOptions & Record<string, unknown>;
/** Mapping of ISO 3166-1 alpha-2 country codes to map providers, with optional default fallback. @keywords country provider map */
export interface MapProviderByCountry {
    /** Fallback provider when country is not matched. */
    readonly default?: MapProviderName;
    /** Provider for a specific ISO 3166-1 alpha-2 country code. */
    readonly [countryCode: string]: MapProviderName | undefined;
}
/** Map provider selection: single provider or country-to-provider map. @keywords provider selection */
export type MapProviderSelection = MapProviderName | MapProviderByCountry;
/** Google Maps provider configuration with optional default Map ID. @keywords google map id */
export interface GoogleMapProviderOptions extends GoogleMapLoaderOptions {
    /** Default Map ID from Google Cloud Console used by useMapView when not overridden. */
    readonly mapId?: string;
}
export interface MapProviderOptionsMap {
    readonly google: GoogleMapProviderOptions;
    readonly openStreetMap: OpenStreetMapLoaderOptions;
    readonly mapbox: MapboxLoaderOptions;
    readonly yandex: YandexMapLoaderOptions;
    readonly twoGis: TwoGisLoaderOptions;
    readonly amap: AmapLoaderOptions;
    readonly baidu: BaiduMapLoaderOptions;
    readonly goong: GoongMapLoaderOptions;
    readonly vietmap: VietmapLoaderOptions;
}
/** Per-provider connection and configuration options for built-in and custom providers. @keywords providers options */
export type MapProvidersOptions = Partial<MapProviderOptionsMap> & {
    /** Custom provider options keyed by provider name. */
    readonly [customProvider: string]: CustomMapProviderOptions | MapProviderOptionsMap[BuiltInMapProviderName] | undefined;
};
/** Public contract for any map SDK loader (built-in or custom). @keywords map loader SDK contract */
export interface MapLoaderContract {
    /** Checks whether the SDK has finished loading. */
    isLoaded: () => boolean;
    /** Returns the configured language of SDK responses. */
    getLanguage: () => string;
    /** Returns the raw loader options. */
    getOptions: () => MapLoaderOptions;
    /** Returns the provider identifier. */
    getProvider: () => MapProviderName;
    /** Returns the country used as region bias. */
    getRegion: () => string;
    /** Clears the cached SDK reference. */
    reset: () => MapLoaderContract;
    /** Loads the SDK. */
    load: () => Promise<unknown>;
}
/** Public contract for any map marker (built-in or custom). @keywords map marker contract */
export interface MapMarkerContract {
    /** Checks whether the native marker is created. */
    isCreated: () => boolean;
    /** Returns the marker identifier. */
    getId: () => string;
    /** Returns the native provider marker instance. */
    getNativeMarker: () => unknown;
    /** Returns a snapshot of marker options. */
    getOptions: () => MapMarkerOptions;
    /** Returns the current marker position. */
    getPosition: () => MapCoordinates;
    /** Enables or disables dragging for the marker. */
    setDraggable: (draggable: boolean) => MapMarkerContract;
    /** Moves the marker to a new position. */
    setPosition: (position: MapCoordinates) => MapMarkerContract;
    /** Removes the marker from the map. */
    remove: () => MapMarkerContract;
    /** Closes the marker popup. */
    closePopup: () => MapMarkerContract;
    /** Creates the native marker once. */
    create: () => Promise<unknown>;
    /** Subscribes to marker clicks. */
    onClick: (listener: () => void) => () => void;
    /** Subscribes to marker drag end events. */
    onDragEnd: (listener: (coordinates: MapCoordinates) => void) => () => void;
    /** Opens the marker popup. */
    openPopup: () => MapMarkerContract;
}
/** Public contract for any interactive map view (built-in or custom). @keywords map view contract */
export interface MapViewContract {
    /** Checks whether the map is rendered and ready. */
    isReady: () => boolean;
    /** Returns the visible bounding box. */
    getBounds: () => MapBounds | undefined;
    /** Returns the current center coordinates. */
    getCenter: () => MapCoordinates | undefined;
    /** Returns the container DOM element. */
    getElement: () => HTMLElement | undefined;
    /** Returns the main center marker if created. */
    getMainMarker: () => MapMarkerContract | undefined;
    /** Returns the native provider map instance. */
    getMap: () => unknown;
    /** Returns the current base map layer type. */
    getMapType: () => MapType;
    /** Returns a marker by identifier. */
    getMarker: (id: string) => MapMarkerContract | undefined;
    /** Returns all markers attached to the map. */
    getMarkers: () => MapMarkerContract[];
    /** Returns the current zoom level. */
    getZoom: () => MapZoom;
    /** Returns the current numeric zoom level. */
    getZoomNumber: () => number;
    /** Sets the map center. */
    setCenter: (center: MapCoordinates) => MapViewContract;
    /** Moves the map into a different container element. */
    setElement: (element?: HTMLElement) => Promise<void>;
    /** Changes the base map layer type. */
    setMapType: (mapType: MapType) => MapViewContract;
    /** Changes the zoom level. */
    setZoom: (zoom: MapZoom) => MapViewContract;
    /** Draws a circle overlay. */
    addCircle: (center: MapCoordinates, radiusMeters: number, options?: MapCircleOptions) => MapOverlayHandle | undefined;
    /** Adds a marker to the map. */
    addMarker: (position: MapCoordinates, options?: MapMarkerOptions) => Promise<string | undefined>;
    /** Draws a polygon overlay. */
    addPolygon: (points: readonly MapCoordinates[], options?: MapPolygonOptions) => MapOverlayHandle | undefined;
    /** Draws a polyline overlay. */
    addPolyline: (points: readonly MapCoordinates[], options?: MapPolylineOptions) => MapOverlayHandle | undefined;
    /** Removes a circle overlay by ID. */
    removeCircle: (id: string) => MapViewContract;
    /** Removes a marker by ID. */
    removeMarker: (id: string) => MapViewContract;
    /** Removes a polygon overlay by ID. */
    removePolygon: (id: string) => MapViewContract;
    /** Removes a polyline overlay by ID. */
    removePolyline: (id: string) => MapViewContract;
    /** Updates position or draggable state of a marker. */
    updateMarker: (id: string, changes: { readonly position?: MapCoordinates; readonly draggable?: boolean; }) => MapViewContract;
    /** Removes all circles. */
    clearCircles: () => MapViewContract;
    /** Removes all markers (optionally including main marker). */
    clearMarkers: (includeMain?: boolean) => MapViewContract;
    /** Removes all polygons. */
    clearPolygons: () => MapViewContract;
    /** Removes all polylines. */
    clearPolylines: () => MapViewContract;
    /** Destroys the map instance and cleans up resources. */
    destroy: () => MapViewContract;
    /** Adjusts the viewport to enclose bounds or coordinates. */
    fitBounds: (target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number) => MapViewContract;
    /** Adjusts the viewport to show all markers. */
    fitMarkers: (padding?: MapPadding | number) => MapViewContract;
    /** Smoothly flies the camera to a center and optional zoom. */
    flyTo: (center: MapCoordinates, zoom?: MapZoom) => MapViewContract;
    /** Subscribes to clicks on the map. */
    onClick: (listener: (event: MapClickEvent) => void) => () => void;
    /** Subscribes to viewport movement completion. */
    onMoveEnd: (listener: (state: MapViewportState) => void) => () => void;
    /** Subscribes to zoom level changes. */
    onZoomChange: (listener: (zoom: number) => void) => () => void;
    /** Smoothly pans the map to coordinates. */
    panTo: (center: MapCoordinates) => MapViewContract;
    /** Renders the map inside the container element. */
    render: () => Promise<void>;
    /** Notifies the map that container dimensions changed. */
    resize: () => MapViewContract;
    /** Increases the zoom level. */
    zoomIn: (step?: number) => MapViewContract;
    /** Decreases the zoom level. */
    zoomOut: (step?: number) => MapViewContract;
}
/** Public contract for any places/geocoding service (built-in or custom). @keywords places service geocoding contract */
export interface PlacesServiceContract<Place extends PlaceAbstract<unknown> = PlaceAbstract<unknown>> {
    /** Loads full place details by provider identifier. */
    getPlaceById: (placeId: string, options?: PlaceDetailsOptions) => Promise<Place>;
    /** Returns lightweight autocomplete suggestions. */
    autocomplete: (query: string, options?: PlaceAutocompleteOptions) => Promise<PlaceSuggestion[]>;
    /** Converts an address string into coordinates. */
    geocode: (address: string, options?: PlaceAddressSearchOptions) => Promise<MapCoordinates | undefined>;
    /** Finds the place located at the provided coordinates. */
    reverseGeocode: (coordinates: MapCoordinates, options?: PlaceReverseGeocodeOptions) => Promise<Place>;
    /** Returns unique formatted addresses. */
    searchAddresses: (query: string, options?: PlaceAddressSearchOptions) => Promise<string[]>;
    /** Returns unique city names. */
    searchCities: (query: string, options?: PlaceSearchOptions) => Promise<string[]>;
    /** Returns unique country names. */
    searchCountries: (query: string, options?: PlaceSearchOptions) => Promise<string[]>;
    /** Searches for places near coordinates. */
    searchNearby: (coordinates: MapCoordinates, options?: PlaceNearbySearchOptions) => Promise<Place[]>;
    /** Searches for full places matching text input. */
    searchPlaces: (query: string, options?: PlaceAddressSearchOptions) => Promise<Place[]>;
    /** Returns unique region names. */
    searchRegions: (query: string, options?: PlaceSearchOptions) => Promise<string[]>;
}
/** Context passed to a custom provider's createLoader factory. @keywords custom loader context */
export interface MapCustomLoaderContext {
    /** Registered provider identifier. */
    readonly provider: string;
    /** Merged loader options. */
    readonly options: CustomMapProviderOptions;
    /** Error reporting instance. */
    readonly errorCenter: ErrorCenterInstance;
}
/** Context passed to a custom provider's createView factory. @keywords custom view context */
export interface MapCustomViewContext {
    /** Registered provider identifier. */
    readonly provider: string;
    /** Cached loader instance from useMapLoader, if available. */
    readonly loader?: MapLoaderAny;
    /** Container DOM element. */
    readonly element?: HTMLElement;
    /** Merged map view options. */
    readonly options: MapViewOptions;
    /** Stored provider-specific options. */
    readonly providerOptions?: CustomMapProviderOptions;
    /** Original call-site hook options. */
    readonly hookOptions?: UseMapViewOptions;
    /** Error reporting instance. */
    readonly errorCenter: ErrorCenterInstance;
}
/** Public contract for place normalization rules controller (built-in or custom). @keywords place rules normalization contract */
export interface PlaceRulesContract<Place extends PlaceAbstract<unknown> = PlaceAbstract<unknown>> {
    /** Returns a shallow copy of the configured rule sets. */
    getRuleSets: () => readonly PlaceRuleSet<Place>[];
    /** Returns requested and configured secondary country codes. */
    getSecondaryCountryCodes: (countryCode: string) => string[];
    /** Applies the first matching rule to a single place. */
    apply: (place: Place, resolveNeutralPlace?: (place: Place) => Promise<Place>) => Promise<Place>;
    /** Applies rules to a list of places and drops empty entries. */
    applyList: (places: readonly Place[], resolveNeutralPlace?: (place: Place) => Promise<Place>) => Promise<Place[]>;
}
/** Accepted place normalization rules input: controller, single rule set, or array of rule sets. @keywords place rules input */
export type MapPlaceRulesInput = PlaceRulesContract<PlaceAbstract<unknown>> | PlaceRuleSet<PlaceAbstract<unknown>> | readonly PlaceRuleSet<PlaceAbstract<unknown>>[];
/** Context passed to a custom provider's createPlacesService factory. @keywords custom places service context */
export interface MapCustomPlacesServiceContext {
    /** Registered provider identifier. */
    readonly provider: string;
    /** Cached loader instance from useMapLoader, if available. */
    readonly loader?: MapLoaderAny;
    /** Active PlaceRulesContract instance when configured. */
    readonly rules?: PlaceRulesContract<PlaceAbstract<unknown>>;
    /** Active declarative place normalization rule sets. */
    readonly ruleSets: readonly PlaceRuleSet<PlaceAbstract<unknown>>[];
    /** Error reporting instance. */
    readonly errorCenter: ErrorCenterInstance;
}
/** Custom map provider definition registered via initMaps or MapConfig.addCustomProvider. Can add a new provider or override built-in factories. @keywords custom provider definition */
export interface MapCustomProviderDefinition {
    /** Default connection options for this provider (overridden by providers[name]). */
    readonly options?: CustomMapProviderOptions;
    /** Factory creating the provider's SDK loader instance. */
    readonly createLoader?: (context: MapCustomLoaderContext) => MapLoaderContract;
    /** Factory creating a provider map view instance. */
    readonly createView?: (context: MapCustomViewContext) => MapViewContract;
    /** Factory creating the provider's places/geocoding service instance. */
    readonly createPlacesService?: (context: MapCustomPlacesServiceContext) => PlacesServiceContract;
}
export type MapCustomProvidersRegistry = Readonly<Record<string, MapCustomProviderDefinition>>;
/** Master initialization options passed to initMaps and MapConfig.set. @keywords maps init options */
export interface MapsInitOptions {
    /** Active map provider (single name or country-to-provider map with optional default). */
    readonly provider?: MapProviderSelection;
    /** Per-provider connection options for built-in and custom providers. */
    readonly providers?: MapProvidersOptions;
    /** Custom map provider factory definitions (new providers or overrides). */
    readonly customProviders?: MapCustomProvidersRegistry;
    /** Shared base loader options applied to every provider before overrides. */
    readonly loaderOptions?: MapLoaderOptions;
    /** Shared default map view options merged into useMapView calls. */
    readonly viewOptions?: MapViewOptions;
    /** Place normalization rules applied by useMapPlacesService and useMapPlaceRules. */
    readonly rules?: MapPlaceRulesInput;
    /** Optional custom ErrorCenterInstance override. */
    readonly errorCenter?: ErrorCenterInstance;
}
/** Shared options accepted by map service hooks (useMapLoader, useMapPlacesService, useMapGeolocation). @keywords service hook options */
export interface UseMapServiceOptions<Provider extends MapProviderName = MapProviderName> {
    /** Explicit provider override bypassing MapConfig selection. */
    readonly provider?: Provider;
    /** Explicit ISO 3166-1 alpha-2 country code for provider resolution (defaults to Geo.getCountry()). */
    readonly countryCode?: string;
    /** Optional custom error reporting instance. */
    readonly errorCenter?: ErrorCenterInstance;
}
/** Options accepted by useMapView. @keywords map view hook options */
export interface UseMapViewOptions<Provider extends MapProviderName = MapProviderName> extends MapViewOptions, UseMapServiceOptions<Provider> {
    /** Optional Google Maps Map ID override (overrides providers.google.mapId). */
    readonly mapId?: string;
}
/** Options accepted by useMapPlacesService. @keywords places service hook options */
export interface UseMapPlacesServiceOptions<Provider extends MapProviderName = MapProviderName> extends UseMapServiceOptions<Provider> {
    /** Optional custom place rules overriding MapConfig rules. */
    readonly rules?: MapPlaceRulesInput;
}
/** Options accepted by useMapGeolocation. @keywords geolocation hook options */
export interface UseMapGeolocationOptions<Provider extends MapProviderName = MapProviderName> extends UseMapPlacesServiceOptions<Provider> {
    /** Whether to attach resolved provider's places service for getPlace() reverse geocoding (defaults to true). */
    readonly withPlacesService?: boolean;
}
export type MapProviderOptionsByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapProviderOptionsMap[Provider] : CustomMapProviderOptions;
export interface MapLoaderOptionsMap {
    readonly google: GoogleMapLoaderOptions;
    readonly openStreetMap: OpenStreetMapLoaderOptions;
    readonly mapbox: MapboxLoaderOptions;
    readonly yandex: YandexMapLoaderOptions;
    readonly twoGis: TwoGisLoaderOptions;
    readonly amap: AmapLoaderOptions;
    readonly baidu: BaiduMapLoaderOptions;
    readonly goong: GoongMapLoaderOptions;
    readonly vietmap: VietmapLoaderOptions;
}
export type MapLoaderOptionsByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapLoaderOptionsMap[Provider] : CustomMapProviderOptions;
export interface MapLoaderMap {
    readonly google: GoogleMapLoader;
    readonly openStreetMap: OpenStreetMapLoader;
    readonly mapbox: MapboxMapLoader;
    readonly yandex: YandexMapLoader;
    readonly twoGis: TwoGisMapLoader;
    readonly amap: AmapMapLoader;
    readonly baidu: BaiduMapLoader;
    readonly goong: GoongMapLoader;
    readonly vietmap: VietmapMapLoader;
}
export type MapLoaderByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapLoaderMap[Provider] : MapLoaderContract;
export type MapLoaderAny = MapLoaderMap[MapProvider] | MapLoaderContract;
export interface MapViewMap {
    readonly google: GoogleMapView;
    readonly openStreetMap: OpenStreetMapView;
    readonly mapbox: MapboxMapView;
    readonly yandex: YandexMapView;
    readonly twoGis: TwoGisMapView;
    readonly amap: AmapMapView;
    readonly baidu: BaiduMapView;
    readonly goong: GoongMapView;
    readonly vietmap: VietmapMapView;
}
export type MapViewByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapViewMap[Provider] : MapViewContract;
export type MapViewAny = MapViewMap[MapProvider] | MapViewContract;
export interface MapPlacesServiceMap {
    readonly google: GooglePlacesService;
    readonly openStreetMap: OpenStreetMapPlacesService;
    readonly mapbox: MapboxPlacesService;
    readonly yandex: YandexPlacesService;
    readonly twoGis: TwoGisPlacesService;
    readonly amap: AmapPlacesService;
    readonly baidu: BaiduPlacesService;
    readonly goong: GoongPlacesService;
    readonly vietmap: VietmapPlacesService;
}
export type MapPlacesServiceByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapPlacesServiceMap[Provider] : PlacesServiceContract;
export type MapPlacesServiceAny = MapPlacesServiceMap[MapProvider] | PlacesServiceContract;
export interface MapPlaceMap {
    readonly google: GooglePlace;
    readonly openStreetMap: OpenStreetMapPlace;
    readonly mapbox: MapboxPlace;
    readonly yandex: YandexPlace;
    readonly twoGis: TwoGisPlace;
    readonly amap: AmapPlace;
    readonly baidu: BaiduPlace;
    readonly goong: GoongPlace;
    readonly vietmap: VietmapPlace;
}
export type MapPlaceByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapPlaceMap[Provider] : PlaceAbstract<unknown>;
export type MapPlaceAny = MapPlaceMap[MapProvider] | PlaceAbstract<unknown>;
export interface MapGeolocationMap {
    readonly google: MapGeolocation<google.maps.places.Place, GooglePlace>;
    readonly openStreetMap: MapGeolocation<OpenStreetMapNominatimResult, OpenStreetMapPlace>;
    readonly mapbox: MapGeolocation<MapboxFeature, MapboxPlace>;
    readonly yandex: MapGeolocation<YandexGeoObject, YandexPlace>;
    readonly twoGis: MapGeolocation<TwoGisCatalogItem, TwoGisPlace>;
    readonly amap: MapGeolocation<AmapRawPlace, AmapPlace>;
    readonly baidu: MapGeolocation<BaiduRawPlace, BaiduPlace>;
    readonly goong: MapGeolocation<GoongRawPlace, GoongPlace>;
    readonly vietmap: MapGeolocation<VietmapRawPlace, VietmapPlace>;
}
export type MapGeolocationByProvider<Provider extends MapProviderName> = Provider extends BuiltInMapProviderName ? MapGeolocationMap[Provider] : MapGeolocation<unknown, PlaceAbstract<unknown>>;
export type MapGeolocationAny = MapGeolocationMap[MapProvider] | MapGeolocation<unknown, PlaceAbstract<unknown>>;