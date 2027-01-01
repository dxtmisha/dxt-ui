// md5:a8ae412662b9e3990353659544ddb810 true
import type { ConstrBind } from '@dxtmisha/functional';
import type { MapControlsOptions, MapProviderName, MapTheme, MapViewAny } from '@dxtmisha/maps';
type MapPropsToken = {
    aspectRatio?: 'wide' | 'standard' | 'square' | 'auto';
    disabled?: boolean;
};
/** Basic properties of the master Map component: map view/provider config, controls, declarative overlays and UI states. @keywords map props options config properties */
export type MapPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic, MapControls extends MapControlsPropsBasic = MapControlsPropsBasic, MapControlZoom extends MapControlZoomPropsBasic = MapControlZoomPropsBasic, MapControlGeolocation extends MapControlGeolocationPropsBasic = MapControlGeolocationPropsBasic, MapControlMapType extends MapControlMapTypePropsBasic = MapControlMapTypePropsBasic, MapControlScale extends MapControlScalePropsBasic = MapControlScalePropsBasic, MapControlSearch extends MapControlSearchPropsBasic = MapControlSearchPropsBasic> = AriaLabelPropsInclude & ClientOnlyPropsInclude & SkeletonPropsInclude & ButtonPropsInclude<Button> & ProgressPropsInclude<Progress> & MapControlsPropsInclude<MapControls> & MapControlZoomPropsInclude<MapControlZoom> & MapControlGeolocationPropsInclude<MapControlGeolocation> & MapControlMapTypePropsInclude<MapControlMapType> & MapControlScalePropsInclude<MapControlScale> & MapControlSearchPropsInclude<MapControlSearch> & ModelPropsCenter & ModelPropsZoom & ModelPropsMapType & TextMapPropsInclude & TextMapEmptyPropsInclude & TextMapErrorPropsInclude & TextLoadingPropsInclude & TextRetryPropsInclude & {
    /** Explicit map view instance bypassing `useMapView`. @keywords mapView map instance */
    mapView?: MapViewAny;
    /** Explicit geolocation service instance. @keywords geolocation service */
    geolocation?: MapGeolocationContract;
    /** Map provider name override. */
    provider?: MapProviderName;
    /** ISO country code used for MapConfig provider resolution. */
    providerCountryCode?: string;
    /** Google Maps Map ID override. */
    mapId?: string;
    /** Minimum allowed zoom level. */
    minZoom?: number;
    /** Maximum allowed zoom level. */
    maxZoom?: number;
    /** Visual color theme. */
    theme?: MapTheme;
    /** Custom provider map style URL or identifier. */
    mapStyle?: string;
    /** Enable user pan and zoom interactions. */
    interactive?: boolean;
    /** Create the main marker at center. */
    showMainMarker?: boolean;
    /** Clicking moves the main marker. */
    moveMarkerOnClick?: boolean;
    /** Controls mode: 'custom' disables provider native controls, 'native' keeps provider controls. @keywords controlsMode custom native */
    controlsMode?: MapControlsMode;
    /** Native provider controls override. */
    nativeControls?: MapControlsOptions;
    /** Auto-render built-in custom MapControls toolbar. */
    showControls?: boolean;
    /** Position of auto-rendered MapControls. */
    controlsPosition?: MapControlPosition;
    /** Layout direction of auto-rendered MapControls. */
    controlsDirection?: MapControlDirection;
    /** Show zoom buttons in auto-rendered controls. */
    showZoom?: boolean;
    /** Show geolocation button in auto-rendered controls. */
    showGeolocation?: boolean;
    /** Show map type switcher in auto-rendered controls. */
    showMapType?: boolean;
    /** Show geodesic scale bar. */
    showScale?: boolean;
    /** Position of auto-rendered scale bar. */
    scalePosition?: MapControlPosition;
    /** Show place search input control on the map. */
    showSearch?: boolean;
    /** Position of auto-rendered place search input. */
    searchPosition?: MapControlPosition;
    /** Placeholder for auto-rendered place search input. */
    searchPlaceholder?: string;
    /** Show fullscreen button in auto-rendered controls. */
    showFullscreen?: boolean;
    /** Show fit-all-markers button in auto-rendered controls. */
    showFitMarkers?: boolean;
    /** Declarative markers list. */
    markers?: readonly MapMarkerItem[];
    /** Declarative polylines list. */
    polylines?: readonly MapPolylineItem[];
    /** Declarative polygons list. */
    polygons?: readonly MapPolygonItem[];
    /** Declarative circles list. */
    circles?: readonly MapCircleItem[];
    /** Disabled state. */
    disabled?: boolean;
    /** Force external error state. */
    error?: boolean;
    /** Custom error message. */
    errorMessage?: string;
    /** Icon for error state. */
    iconError?: IconValue;
    /** Icon for empty state. */
    iconEmpty?: IconValue;
    /** Additional icon props. */
    iconAttrs?: ConstrBind<Icon>;
    /** Tab index for keyboard focus. */
    tabindex?: number;
};
/** Incoming Map component props (basic props + design token props). @keywords map props input */
export type MapProps = MapPropsBasic & MapPropsToken;
/** Default property values of the Map component. @keywords map defaults default values */
export declare const defaultsMap: {
    aspectRatio: string;
    zoom: number;
    minZoom: number;
    maxZoom: number;
    mapType: string;
    interactive: boolean;
    controlsMode: string;
    showControls: boolean;
    controlsPosition: string;
    controlsDirection: string;
    showZoom: boolean;
    showGeolocation: boolean;
    showMapType: boolean;
    showScale: boolean;
    scalePosition: string;
    showSearch: boolean;
    searchPosition: string;
    showFullscreen: boolean;
    showFitMarkers: boolean;
    iconError: string;
    iconEmpty: string;
};