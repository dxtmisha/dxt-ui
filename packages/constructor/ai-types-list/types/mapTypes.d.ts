// md5:807de2d2fe1b35fac29a51d71ffddc8b true
import type { InjectionKey } from 'vue';
import type { MapBounds, MapCircleOptions, MapCoordinates, MapGeolocationOptions, MapMarkerIcon, MapPadding, MapPlaceData, MapPolygonOptions, MapPolylineOptions, MapProviderName, MapTheme, MapType, MapViewAny, MapZoom, PlaceAbstract } from '@dxtmisha/maps';
/** Corner placement of map control containers. @keywords map control position corner */
export type MapControlPosition = 'topStart' | 'topEnd' | 'bottomStart' | 'bottomEnd';
/** Layout direction of controls inside a MapControls bar. @keywords map controls direction layout */
export type MapControlDirection = 'vertical' | 'horizontal';
/** Distance measurement system used by the map scale bar. @keywords map scale unit measurement */
export type MapScaleUnit = 'metric' | 'imperial';
/** Supported geometric overlay types rendered on the map. @keywords map overlay type geometry */
export type MapOverlayType = 'polyline' | 'polygon' | 'circle';
/** Lifecycle status of the interactive map view. @keywords map status lifecycle */
export type MapStatus = 'idle' | 'loading' | 'ready' | 'error';
/** Controls rendering mode for Map ('custom' hides native provider chrome; 'native' preserves provider controls). @keywords map controls mode custom native */
export type MapControlsMode = 'custom' | 'native';
/** Declarative marker definition passed via props or registered by MapMarker. @keywords map marker item definition */
export type MapMarkerItem = {
  /** Stable marker identifier. */
  readonly id?: string;
  /** Geographic coordinates of the marker. */
  readonly coordinates: MapCoordinates;
  /** Tooltip or accessible title. */
  readonly title?: string;
  /** Popup description text. */
  readonly description?: string;
  /** Short label rendered on the marker. */
  readonly label?: string;
  /** Custom marker icon configuration. */
  readonly icon?: MapMarkerIcon;
  /** Accent color of the default marker. */
  readonly color?: string;
  /** Whether the marker can be dragged. */
  readonly draggable?: boolean;
  /** Stacking order. */
  readonly zIndex?: number;
  /** Whether to open the marker popup automatically. */
  readonly openPopup?: boolean;
  /** Click callback. */
  readonly onClick?: () => void;
  /** Drag end callback. */
  readonly onDragEnd?: (coordinates: MapCoordinates) => void;
};
/** Declarative polyline overlay definition. @keywords map polyline overlay item */
export type MapPolylineItem = MapPolylineOptions & {
  /** Ordered vertex coordinates. */
  readonly points: readonly MapCoordinates[];
};
/** Declarative polygon overlay definition. @keywords map polygon overlay item */
export type MapPolygonItem = MapPolygonOptions & {
  /** Ordered ring vertex coordinates. */
  readonly points: readonly MapCoordinates[];
};
/** Declarative circle overlay definition. @keywords map circle overlay item */
export type MapCircleItem = MapCircleOptions & {
  /** Center coordinates of the circle. */
  readonly center: MapCoordinates;
  /** Circle radius in meters. */
  readonly radius: number;
};
/** Unified declarative overlay registration payload sent by MapOverlay to parent Map. @keywords map overlay item registration payload */
export type MapOverlayItem = ({
  /** Overlay geometry type. */
  readonly type: 'polyline';
  /** Unique overlay identifier. */
  readonly id: string;
  /** Ordered vertex coordinates. */
  readonly points: readonly MapCoordinates[];
} & Omit<MapPolylineOptions, 'id'>) | ({
  /** Overlay geometry type. */
  readonly type: 'polygon';
  /** Unique overlay identifier. */
  readonly id: string;
  /** Ordered ring vertex coordinates. */
  readonly points: readonly MapCoordinates[];
} & Omit<MapPolygonOptions, 'id'>) | ({
  /** Overlay geometry type. */
  readonly type: 'circle';
  /** Unique overlay identifier. */
  readonly id: string;
  /** Center coordinates. */
  readonly center: MapCoordinates;
  /** Circle radius in meters. */
  readonly radius: number;
} & Omit<MapCircleOptions, 'id'>);
/** Event payload emitted when a map marker is clicked or dragged. @keywords map marker event click drag */
export type MapMarkerEvent = {
  /** Marker identifier. */
  readonly id: string;
  /** Current marker coordinates. */
  readonly coordinates: MapCoordinates;
  /** Source declarative marker definition if available. */
  readonly marker?: MapMarkerItem;
};
/** Public structural geolocation service contract satisfied by `MapGeolocation` and custom implementations. @keywords map geolocation contract service */
export type MapGeolocationContract = {
  /** Checks whether browser geolocation API is supported. */
  readonly isSupported?: () => boolean;
  /** Returns current user coordinates. */
  readonly getCoordinates: (options?: MapGeolocationOptions) => Promise<MapCoordinates | undefined>;
  /** Returns reverse-geocoded place at user position. */
  readonly getPlace: (options?: MapGeolocationOptions) => Promise<PlaceAbstract<unknown> | undefined>;
};
/** Event payload emitted when user geolocation succeeds. @keywords map geolocation event success */
export type MapGeolocationEvent = {
  /** Resolved geographic coordinates. */
  readonly coordinates: MapCoordinates;
  /** Live place model returned by reverse geocoding when enabled. */
  readonly place?: PlaceAbstract<unknown>;
  /** Serializable place snapshot when reverse geocoding succeeded. */
  readonly data?: MapPlaceData;
};
/** Error event payload emitted by map components. @keywords map error event */
export type MapErrorEvent = {
  /** Human-readable error message. */
  readonly message: string;
  /** Original error object. */
  readonly error?: unknown;
};
/** Computed scale bar dimensions and formatted label. @keywords map scale bar result dimensions label */
export type MapScaleBarResult = {
  /** Ground distance represented by the bar in meters. */
  readonly meters: number;
  /** Rendered width of the scale bar in pixels. */
  readonly widthPixels: number;
  /** Locale-formatted distance label. */
  readonly label: string;
};
/** Unified reactive state and imperative action bag passed to Map slots. @keywords map slot data reactive state actions */
export type MapSlotData = {
  /** Current lifecycle status. */
  readonly status: MapStatus;
  /** Whether the map view is ready. */
  readonly isReady: boolean;
  /** Whether the map is currently loading. */
  readonly isLoading: boolean;
  /** Whether the map is in error state. */
  readonly isError: boolean;
  /** Whether map coordinates are absent. */
  readonly isEmpty: boolean;
  /** Whether fullscreen mode is active. */
  readonly isFullscreen: boolean;
  /** Whether geolocation lookup is running. */
  readonly isLocating: boolean;
  /** Current center coordinates. */
  readonly center?: MapCoordinates;
  /** Current numeric zoom level. */
  readonly zoom: number;
  /** Minimum allowed zoom level. */
  readonly minZoom: number;
  /** Maximum allowed zoom level. */
  readonly maxZoom: number;
  /** Current base map layer type. */
  readonly mapType: MapType;
  /** Current visual theme. */
  readonly theme?: MapTheme;
  /** Current visible bounds if available. */
  readonly bounds?: MapBounds;
  /** Active error payload if failed. */
  readonly error?: MapErrorEvent;
  /** Underlying map view instance when ready. */
  readonly mapView?: MapViewAny;
  /** Increases zoom level. */
  readonly zoomIn: (step?: number) => void;
  /** Decreases zoom level. */
  readonly zoomOut: (step?: number) => void;
  /** Sets zoom level. */
  readonly setZoom: (zoom: MapZoom) => void;
  /** Sets center coordinates. */
  readonly setCenter: (center: MapCoordinates) => void;
  /** Changes base layer type. */
  readonly setMapType: (mapType: MapType) => void;
  /** Smoothly flies camera to target. */
  readonly flyTo: (center: MapCoordinates, zoom?: MapZoom) => void;
  /** Smoothly pans map to coordinates. */
  readonly panTo: (center: MapCoordinates) => void;
  /** Fits viewport to bounds or points. */
  readonly fitBounds: (target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number) => void;
  /** Fits viewport to all markers. */
  readonly fitMarkers: (padding?: MapPadding | number) => void;
  /** Toggles fullscreen mode. */
  readonly toggleFullscreen: () => Promise<void>;
  /** Locates current user position and optionally moves map. */
  readonly locateUser: (options?: MapGeolocationOptions, resolvePlace?: boolean, moveMap?: boolean, zoom?: MapZoom) => Promise<MapGeolocationEvent | undefined>;
  /** Reloads the map instance. */
  readonly reload: () => Promise<void>;
};
/** Reactive context provided by master Map to descendant MapControls, MapControl*, MapMarker, and MapOverlay constructors via Vue provide/inject. @keywords map context provide inject reactive */
export type MapContext = {
  /** Checks whether the map is ready. */
  isReady(): boolean;
  /** Checks whether the map is disabled. */
  isDisabled(): boolean;
  /** Checks whether fullscreen mode is active. */
  isFullscreen(): boolean;
  /** Checks whether user geolocation is currently resolving. */
  isLocating(): boolean;
  /** Checks whether any markers exist on the map. */
  hasMarkers(): boolean;
  /** Returns current center coordinates. */
  getCenter(): MapCoordinates | undefined;
  /** Returns current numeric zoom level. */
  getZoom(): number;
  /** Returns minimum allowed zoom level. */
  getMinZoom(): number;
  /** Returns maximum allowed zoom level. */
  getMaxZoom(): number;
  /** Returns active base map layer type. */
  getMapType(): MapType;
  /** Returns active visible bounds. */
  getBounds(): MapBounds | undefined;
  /** Returns configured provider override. */
  getProvider(): MapProviderName | undefined;
  /** Returns configured provider country code. */
  getProviderCountryCode(): string | undefined;
  /** Returns active underlying map view instance. */
  getMapView(): MapViewAny | undefined;
  /** Increases zoom level. */
  zoomIn(step?: number): void;
  /** Decreases zoom level. */
  zoomOut(step?: number): void;
  /** Sets zoom level. */
  setZoom(zoom: MapZoom): void;
  /** Sets center coordinates. */
  setCenter(center: MapCoordinates): void;
  /** Changes base map layer type. */
  setMapType(mapType: MapType): void;
  /** Smoothly flies camera to coordinates. */
  flyTo(center: MapCoordinates, zoom?: MapZoom): void;
  /** Smoothly pans map to coordinates. */
  panTo(center: MapCoordinates): void;
  /** Fits viewport to bounds or coordinates. */
  fitBounds(target: MapBounds | readonly MapCoordinates[], padding?: MapPadding | number): void;
  /** Fits viewport to all markers. */
  fitMarkers(padding?: MapPadding | number): void;
  /** Toggles fullscreen mode. */
  toggleFullscreen(): Promise<void>;
  /** Locates current user position and optionally moves map. */
  locateUser(options?: MapGeolocationOptions, resolvePlace?: boolean, moveMap?: boolean, zoom?: MapZoom): Promise<MapGeolocationEvent | undefined>;
  /** Registers or updates a slot-composed marker. */
  registerMarker(id: string, marker: MapMarkerItem): void;
  /** Unregisters a slot-composed marker. */
  unregisterMarker(id: string): void;
  /** Registers or updates a slot-composed overlay. */
  registerOverlay(overlay: MapOverlayItem): void;
  /** Unregisters a slot-composed overlay. */
  unregisterOverlay(id: string): void;
};
/** Vue injection key for shared MapContext. @keywords map context injection key vue */
export declare const MAP_CONTEXT_KEY: InjectionKey<MapContext>;