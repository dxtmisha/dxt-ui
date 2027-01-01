// md5:3104b32929ab97d341d0bfecc577c598 true
/** Loader options for AMap (Gaode / 高德地图) JS API. @keywords amap loader options apiKey securityJsCode serviceHost restApiKey coordinateSystem plugins */
export interface AmapLoaderOptions extends MapLoaderOptions {
    /** AMap JS API key. @keywords amap api key */
    readonly apiKey: string;
    /** Security JS code required by AMap JS API 2.0. @keywords securityJsCode security verification */
    readonly securityJsCode?: string;
    /** Proxy service host used for AMap security verification. @keywords serviceHost proxy */
    readonly serviceHost?: string;
    /** Separate key for AMap Web Service REST API. @keywords restApiKey REST key */
    readonly restApiKey?: string;
    /** Base URL for AMap REST API requests. @keywords restUrl REST endpoint */
    readonly restUrl?: string;
    /** Coordinate system exposed by this library (defaults to `'wgs84'`). @keywords coordinateSystem wgs84 gcj02 */
    readonly coordinateSystem?: Exclude<MapCoordinateSystem, 'bd09'>;
    /** AMap plugins to preload. @keywords plugins preload */
    readonly plugins?: readonly string[];
}
export interface AmapLngLat {
    readonly getLat: () => number;
    readonly getLng: () => number;
}
export interface AmapBounds {
    readonly getNorthEast: () => AmapLngLat;
    readonly getSouthWest: () => AmapLngLat;
}
export interface AmapEvent {
    readonly lnglat?: AmapLngLat;
}
export interface AmapOverlayInstance {
    setMap: (map: AmapMapInstance | null) => void;
}
export interface AmapInfoWindowInstance {
    open: (map: AmapMapInstance, position: readonly [number, number]) => void;
    close: () => void;
}
export interface AmapMarkerInstance {
    setPosition: (position: readonly [number, number]) => void;
    getPosition: () => AmapLngLat;
    setDraggable: (draggable: boolean) => void;
    setMap: (map: AmapMapInstance | null) => void;
    on: (event: string, listener: (payload: AmapEvent) => void) => void;
    off: (event: string, listener: (payload: AmapEvent) => void) => void;
}
/** Minimal AMap Map instance contract used for camera, overlays and events. @keywords map instance camera zoom bounds overlay events */
export interface AmapMapInstance {
    getCenter: () => AmapLngLat;
    getZoom: () => number;
    getBounds: () => AmapBounds;
    setCenter: (center: readonly [number, number]) => void;
    setZoom: (zoom: number) => void;
    setZoomAndCenter: (zoom: number, center: readonly [number, number]) => void;
    panTo: (center: readonly [number, number]) => void;
    setMapStyle: (style: string) => void;
    setBounds?: (bounds: unknown, immediately?: boolean, avoid?: readonly number[]) => void;
    setFitView: (overlays?: readonly unknown[], immediately?: boolean, avoid?: readonly number[]) => void;
    add: (overlay: unknown) => void;
    remove: (overlay: unknown) => void;
    resize: () => void;
    destroy: () => void;
    on: (event: string, listener: (payload: AmapEvent) => void) => void;
    off: (event: string, listener: (payload: AmapEvent) => void) => void;
}
/** Minimal AMap SDK namespace exposing map, marker, info window, overlay and tile layer constructors. @keywords amap sdk namespace Map Marker InfoWindow Polyline Polygon Circle TileLayer */
export interface AmapSdk {
    Map: new (element: HTMLElement, options: Record<string, unknown>) => AmapMapInstance;
    Marker: new (options: Record<string, unknown>) => AmapMarkerInstance;
    InfoWindow: new (options: Record<string, unknown>) => AmapInfoWindowInstance;
    Polyline: new (options: Record<string, unknown>) => AmapOverlayInstance;
    Polygon: new (options: Record<string, unknown>) => AmapOverlayInstance;
    Circle: new (options: Record<string, unknown>) => AmapOverlayInstance;
    Bounds?: new (southWest: readonly [number, number], northEast: readonly [number, number]) => unknown;
    TileLayer?: {
        Satellite?: new () => AmapOverlayInstance;
        RoadNet?: new () => AmapOverlayInstance;
    };
}
/** Raw place/POI/geocode record returned by AMap REST API v3. @keywords raw place POI geocode address location adcode */
export interface AmapRawPlace {
    readonly id?: string | readonly unknown[];
    readonly name?: string;
    readonly formatted_address?: string | readonly unknown[];
    readonly address?: string | readonly unknown[];
    readonly location?: string | readonly unknown[];
    readonly type?: string | readonly unknown[];
    readonly country?: string | readonly unknown[];
    readonly province?: string | readonly unknown[];
    readonly city?: string | readonly unknown[];
    readonly district?: string | readonly unknown[];
    readonly adcode?: string | readonly unknown[];
    readonly township?: string | readonly unknown[];
    readonly streetNumber?: {
        readonly street?: string | readonly unknown[];
        readonly number?: string | readonly unknown[];
    };
    readonly postcode?: string | readonly unknown[];
}
/** Envelope returned by the AMap geocode endpoint. @keywords geocode response status geocodes */
export interface AmapGeocodeResponse {
    readonly status?: string;
    readonly info?: string;
    readonly infocode?: string;
    readonly geocodes?: readonly AmapRawPlace[];
}
/** Envelope returned by the AMap reverse geocode endpoint. @keywords regeocode reverse response addressComponent formatted_address */
export interface AmapRegeocodeResponse {
    readonly status?: string;
    readonly info?: string;
    readonly infocode?: string;
    readonly regeocode?: {
        readonly formatted_address?: string | readonly unknown[];
        readonly addressComponent?: {
            readonly country?: string;
            readonly province?: string | readonly unknown[];
            readonly city?: string | readonly unknown[];
            readonly district?: string | readonly unknown[];
            readonly streetNumber?: {
                readonly street?: string | readonly unknown[];
                readonly number?: string | readonly unknown[];
                readonly location?: string;
            };
        };
    };
}
/** Envelope returned by the AMap input tips endpoint. @keywords inputtips autocomplete suggestions tips response */
export interface AmapInputTipsResponse {
    readonly status?: string;
    readonly info?: string;
    readonly infocode?: string;
    readonly tips?: readonly {
        readonly id?: string | readonly unknown[];
        readonly name?: string;
        readonly district?: string | readonly unknown[];
        readonly address?: string | readonly unknown[];
        readonly location?: string | readonly unknown[];
    }[];
}
/** Envelope returned by AMap POI search and detail endpoints. @keywords poi search detail response pois */
export interface AmapPoiResponse {
    readonly status?: string;
    readonly info?: string;
    readonly infocode?: string;
    readonly pois?: readonly AmapRawPlace[];
}