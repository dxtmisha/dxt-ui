// md5:5a113bc04391634c00585cdb77bfe244 true
import type { Ref, ShallowRef } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';
import type { MapBounds, MapClickEvent, MapCoordinates, MapGeolocationOptions, MapPadding, MapType, MapViewAny, MapViewportState, MapZoom } from '@dxtmisha/maps';
/** Component includes required for the map to function. @keywords map components include */
export type MapComponents = ButtonComponentInclude & IconComponentInclude & ProgressComponentInclude & MapControlsComponentInclude & MapControlZoomComponentInclude & MapControlGeolocationComponentInclude & MapControlMapTypeComponentInclude & MapControlScaleComponentInclude & MapControlSearchComponentInclude;
/** Available map events. @keywords map events emits */
export type MapEmits = ModelEmitsCenter & ModelEmitsZoom & ModelEmitsMapType & {
    /** Emitted when map finishes initial rendering. */
    ready: [mapView: MapViewAny];
    /** Emitted when user clicks on the map. */
    click: [event: MapClickEvent];
    /** Emitted when map viewport movement completes. */
    moveEnd: [state: MapViewportState];
    /** Emitted when zoom level changes. */
    zoomChange: [zoom: number];
    /** Emitted when base map layer type changes. */
    mapTypeChange: [mapType: MapType];
    /** Emitted when any marker is clicked. */
    markerClick: [event: MapMarkerEvent];
    /** Emitted when any draggable marker drag ends. */
    markerDragEnd: [event: MapMarkerEvent];
    /** Emitted when geolocation succeeds. */
    locate: [event: MapGeolocationEvent];
    /** Emitted when a place is selected in the built-in MapControlSearch. */
    searchSelect: [event: InputPlaceSelectEvent];
    /** Emitted when fullscreen state changes. */
    fullscreenChange: [fullscreen: boolean];
    /** Emitted on map initialization or geolocation error. */
    error: [event: MapErrorEvent];
};
/** Public map state and methods exposed by the component. @keywords map expose api */
export interface MapExpose {
    /** Current map lifecycle status. */
    status: Ref<MapStatus>;
    /** Whether map is rendered and ready. */
    isReady: Ref<boolean>;
    /** Current center coordinates. */
    center: Ref<MapCoordinates | undefined>;
    /** Current numeric zoom level. */
    zoom: Ref<number>;
    /** Current base map layer type. */
    mapType: Ref<MapType>;
    /** Current visible bounds. */
    bounds: Ref<MapBounds | undefined>;
    /** Fullscreen state. */
    isFullscreen: Ref<boolean>;
    /** Geolocation lookup state. */
    isLocating: Ref<boolean>;
    /** Active underlying map view instance. */
    mapView: ShallowRef<MapViewAny | undefined>;
    /** Returns active map view instance. */
    getMapView: () => MapViewAny | undefined;
    /** Increases zoom level. */
    zoomIn: (step?: number) => void;
    /** Decreases zoom level. */
    zoomOut: (step?: number) => void;
    /** Sets zoom level. */
    setZoom: (zoom: MapZoom) => void;
    /** Sets center coordinates. */
    setCenter: (center: MapCoordinates) => void;
    /** Changes base map layer type. */
    setMapType: (mapType: MapType) => void;
    /** Smoothly flies camera to target. */
    flyTo: (center: MapCoordinates, zoom?: MapZoom) => void;
    /** Smoothly pans map to coordinates. */
    panTo: (center: MapCoordinates) => void;
    /** Fits viewport to bounds or coordinates. */
    fitBounds: (target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number) => void;
    /** Fits viewport to all markers. */
    fitMarkers: (padding?: MapPadding | number) => void;
    /** Notifies map view about container resize. */
    resize: () => void;
    /** Toggles fullscreen mode. */
    toggleFullscreen: () => Promise<void>;
    /** Locates current user position. */
    locateUser: (options?: MapGeolocationOptions, resolvePlace?: boolean, moveMap?: boolean, zoom?: MapZoom) => Promise<MapGeolocationEvent | undefined>;
    /** Reloads the map instance. */
    reload: () => Promise<void>;
}
/** Available map slots. @keywords map slots */
export interface MapSlots {
    /** Default slot for declarative MapMarker, MapOverlay, MapControls, and custom overlays. */
    default?(props: MapSlotData): any;
    /** Full custom controls layer replacing built-in auto controls. */
    controls?(props: MapSlotData): any;
    /** Top-start corner custom controls slot. */
    topStart?(props: MapSlotData): any;
    /** Top-end corner custom controls slot. */
    topEnd?(props: MapSlotData): any;
    /** Bottom-start corner custom controls slot. */
    bottomStart?(props: MapSlotData): any;
    /** Bottom-end corner custom controls slot. */
    bottomEnd?(props: MapSlotData): any;
    /** Persistent overlay slot rendered above the canvas. */
    overlay?(props: MapSlotData): any;
    /** Custom loading state slot. */
    loading?(props: MapSlotData): any;
    /** Custom error state slot. */
    error?(props: MapSlotData): any;
    /** Custom empty state slot. */
    empty?(props: MapSlotData): any;
}
/** Map CSS class names. @keywords map classes */
export type MapClasses = {
    main: ConstrClass;
    stage: string;
    canvas: string;
    controls: string;
    controlsTopStart: string;
    controlsTopEnd: string;
    controlsBottomStart: string;
    controlsBottomEnd: string;
    overlay: string;
    loading: string;
    error: string;
    empty: string;
};