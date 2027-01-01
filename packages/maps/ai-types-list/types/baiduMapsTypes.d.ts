// md5:adea04d07188893b815d3740e8ffee72 true
/** Loader options for Baidu Maps. @keywords baidu maps loader options api key rest */
export interface BaiduMapLoaderOptions extends MapLoaderOptions {
    /** Browser AK key. @keywords baidu api key ak */
    readonly apiKey: string;
    /** Optional separate server-side Web Service AK key. @keywords baidu rest api key */
    readonly restApiKey?: string;
    /** Optional REST API base URL. @keywords baidu rest url endpoint */
    readonly restUrl?: string;
    /** Exposed coordinate system (defaults to 'wgs84', never 'gcj02'). @keywords baidu coordinate system wgs84 */
    readonly coordinateSystem?: Exclude<MapCoordinateSystem, 'gcj02'>;
}
export interface BaiduPoint {
    readonly lat: number;
    readonly lng: number;
}
export interface BaiduBounds {
    readonly getNorthEast: () => BaiduPoint;
    readonly getSouthWest: () => BaiduPoint;
}
/** Minimal Baidu event payload carrying a coordinate. @keywords baidu event payload latlng point */
export interface BaiduEvent {
    readonly latlng?: BaiduPoint;
    readonly point?: BaiduPoint;
}
/** Minimal Baidu InfoWindow instance. @keywords baidu infowindow overlay popup */
export interface BaiduInfoWindowInstance {
    readonly content?: HTMLElement | string;
}
/** Minimal Baidu Marker instance. @keywords baidu marker overlay pin position dragging */
export interface BaiduMarkerInstance {
    setPosition: (point: BaiduPoint) => void;
    getPosition: () => BaiduPoint;
    enableDragging: () => void;
    disableDragging: () => void;
    setTitle?: (title: string) => void;
    setLabel?: (label: unknown) => void;
    addEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void;
    removeEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void;
    resize?: () => void;
    checkResize?: () => void;
    destroy?: () => void;
}
/** Minimal Baidu Map instance. @keywords baidu map instance center zoom bounds overlays controls */
export interface BaiduMapInstance {
    centerAndZoom: (point: BaiduPoint, zoom: number) => void;
    getCenter: () => BaiduPoint;
    getZoom: () => number;
    getBounds: () => BaiduBounds;
    setCenter: (point: BaiduPoint) => void;
    setZoom: (zoom: number) => void;
    panTo: (point: BaiduPoint) => void;
    setMapType: (mapType: unknown) => void;
    setMapStyleV2?: (style: Record<string, unknown>) => void;
    setViewport: (points: readonly BaiduPoint[], options?: Record<string, unknown>) => void;
    enableScrollWheelZoom: (enable: boolean) => void;
    enableDragging: () => void;
    disableDragging: () => void;
    disableDoubleClickZoom: () => void;
    addControl: (control: unknown) => void;
    addOverlay: (overlay: unknown) => void;
    removeOverlay: (overlay: unknown) => void;
    openInfoWindow: (infoWindow: BaiduInfoWindowInstance, point: BaiduPoint) => void;
    closeInfoWindow: () => void;
    addEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void;
    removeEventListener: (event: string, listener: (payload: BaiduEvent) => void) => void;
    resize?: () => void;
    checkResize?: () => void;
    destroy?: () => void;
}
/** Minimal Baidu Maps GL SDK namespace with constructors. @keywords baidu maps gl sdk namespace constructors */
export interface BaiduMapsSdk {
    Map: new (element: HTMLElement, options?: Record<string, unknown>) => BaiduMapInstance;
    Point: new (longitude: number, latitude: number) => BaiduPoint;
    Marker: new (point: BaiduPoint, options?: Record<string, unknown>) => BaiduMarkerInstance;
    InfoWindow: new (content: HTMLElement | string, options?: Record<string, unknown>) => BaiduInfoWindowInstance;
    Polyline: new (points: readonly BaiduPoint[], options?: Record<string, unknown>) => unknown;
    Polygon: new (points: readonly BaiduPoint[], options?: Record<string, unknown>) => unknown;
    Circle: new (center: BaiduPoint, radius: number, options?: Record<string, unknown>) => unknown;
    Icon?: new (url: string, size: unknown) => unknown;
    Size?: new (width: number, height: number) => unknown;
    Label?: new (text: string, options?: Record<string, unknown>) => unknown;
    ZoomControl?: new () => unknown;
    ScaleControl?: new () => unknown;
}
/** Raw place result from the Baidu Web Service API. @keywords baidu place raw result address location */
export interface BaiduRawPlace {
    readonly uid?: string;
    readonly name?: string;
    readonly address?: string;
    readonly formatted_address?: string;
    readonly province?: string;
    readonly city?: string;
    readonly area?: string;
    readonly district?: string;
    readonly town?: string;
    readonly street?: string;
    readonly street_number?: string;
    readonly adcode?: string | number;
    readonly location?: {
        readonly lat?: number;
        readonly lng?: number;
    };
    readonly addressComponent?: {
        readonly country?: string;
        readonly country_code_iso2?: string;
        readonly province?: string;
        readonly city?: string;
        readonly district?: string;
        readonly street?: string;
        readonly street_number?: string;
    };
    readonly tag?: string;
    readonly level?: string;
}
/** Response envelope of the Baidu suggestion API. @keywords baidu suggestion autocomplete response */
export interface BaiduSuggestionResponse {
    readonly status?: number;
    readonly message?: string;
    readonly result?: readonly BaiduRawPlace[];
}
/** Response envelope of the Baidu place search API. @keywords baidu place search response results */
export interface BaiduPlaceSearchResponse {
    readonly status?: number;
    readonly message?: string;
    readonly results?: readonly BaiduRawPlace[];
}
/** Response envelope of the Baidu place detail API. @keywords baidu place detail response */
export interface BaiduPlaceDetailResponse {
    readonly status?: number;
    readonly message?: string;
    readonly result?: BaiduRawPlace;
}
/** Response envelope of the Baidu forward geocoding API. @keywords baidu geocoding forward response location */
export interface BaiduGeocodingResponse {
    readonly status?: number;
    readonly message?: string;
    readonly result?: {
        readonly location?: {
            readonly lat?: number;
            readonly lng?: number;
        };
        readonly level?: string;
    };
}
/** Response envelope of the Baidu reverse geocoding API. @keywords baidu reverse geocoding response place */
export interface BaiduReverseGeocodingResponse {
    readonly status?: number;
    readonly message?: string;
    readonly result?: BaiduRawPlace;
}