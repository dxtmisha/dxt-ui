// md5:643a801df0723c85f890571c5860abd4 true
/** Minimal longitude-latitude coordinate object for Vector GL maps. @keywords lng lat coordinate vector map */
export interface VectorMapLngLat {
    readonly lat: number;
    readonly lng: number;
}
/** Minimal bounding box for Vector GL maps. @keywords bounds bbox northeast southwest vector map */
export interface VectorMapLngLatBounds {
    getNorthEast: () => VectorMapLngLat;
    getSouthWest: () => VectorMapLngLat;
}
/** Minimal event payload for Vector GL maps. @keywords event lngLat payload vector map */
export interface VectorMapEvent {
    readonly lngLat?: VectorMapLngLat;
}
/** Minimal popup instance interface for Vector GL maps. @keywords popup text DOM open vector map */
export interface VectorMapPopupInstance {
    setDOMContent: (element: HTMLElement) => VectorMapPopupInstance;
    setText: (text: string) => VectorMapPopupInstance;
    remove: () => void;
    isOpen?: () => boolean;
}
/** Minimal marker instance interface for Vector GL maps. @keywords marker lngLat popup draggable vector map */
export interface VectorMapMarkerInstance {
    setLngLat: (coordinates: readonly [
        number,
        number
    ]) => VectorMapMarkerInstance;
    getLngLat: () => VectorMapLngLat;
    setPopup: (popup: VectorMapPopupInstance | null) => VectorMapMarkerInstance;
    getPopup: () => VectorMapPopupInstance | undefined;
    togglePopup: () => VectorMapMarkerInstance;
    setDraggable: (draggable: boolean) => VectorMapMarkerInstance;
    addTo: (map: VectorMapInstance) => VectorMapMarkerInstance;
    remove: () => void;
    getElement: () => HTMLElement;
    on: (event: string, listener: () => void) => VectorMapMarkerInstance;
    off?: (event: string, listener: () => void) => VectorMapMarkerInstance;
}
/** Minimal map instance interface shared by Mapbox GL, Goong JS, and Vietmap GL. @keywords map center zoom bounds layer source style vector */
export interface VectorMapInstance {
    getCenter: () => VectorMapLngLat;
    getZoom: () => number;
    getBounds: () => VectorMapLngLatBounds;
    setCenter: (coordinates: readonly [
        number,
        number
    ]) => VectorMapInstance;
    setZoom: (zoom: number) => VectorMapInstance;
    panTo: (coordinates: readonly [
        number,
        number
    ], options?: Record<string, unknown>) => VectorMapInstance;
    flyTo: (options: Record<string, unknown>) => VectorMapInstance;
    fitBounds: (bounds: readonly [
        readonly [
            number,
            number
        ],
        readonly [
            number,
            number
        ]
    ], options?: Record<string, unknown>) => VectorMapInstance;
    setStyle: (style: string) => VectorMapInstance;
    resize: () => VectorMapInstance;
    remove: () => void;
    addControl: (control: unknown, position?: string) => VectorMapInstance;
    on: (event: string, listener: (payload: VectorMapEvent) => void) => VectorMapInstance;
    off: (event: string, listener: (payload: VectorMapEvent) => void) => VectorMapInstance;
    isStyleLoaded: () => boolean;
    addSource: (id: string, source: Record<string, unknown>) => VectorMapInstance;
    getSource: (id: string) => unknown;
    removeSource: (id: string) => VectorMapInstance;
    addLayer: (layer: Record<string, unknown>) => VectorMapInstance;
    getLayer: (id: string) => unknown;
    removeLayer: (id: string) => VectorMapInstance;
}
/** Minimal SDK namespace shared by Mapbox GL, Goong JS, and Vietmap GL. @keywords sdk namespace map marker popup control vector */
export interface VectorMapSdk {
    accessToken?: string;
    Map: new (options: Record<string, unknown>) => VectorMapInstance;
    Marker: new (options?: Record<string, unknown>) => VectorMapMarkerInstance;
    Popup: new (options?: Record<string, unknown>) => VectorMapPopupInstance;
    NavigationControl?: new (options?: Record<string, unknown>) => unknown;
    ScaleControl?: new (options?: Record<string, unknown>) => unknown;
    FullscreenControl?: new (options?: Record<string, unknown>) => unknown;
}