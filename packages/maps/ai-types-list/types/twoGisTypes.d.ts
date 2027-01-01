// md5:518b4a731a52f3c93497761efed2d691 true
/** Loader options for 2GIS MapGL and Catalog API 3.0 @keywords 2gis loadermapgl catalog options apiKey */
export interface TwoGisLoaderOptions extends MapLoaderOptions {
    readonly apiKey: string;
    readonly catalogApiKey?: string;
    readonly catalogUrl?: string;
}
/** Minimal 2GIS MapGL event payload @keywords 2gis map event lngLat payload */
export interface TwoGisMapEvent {
    readonly lngLat?: readonly [number, number];
}
/** Minimal 2GIS MapGL bounds @keywords 2gis map bounds northEast southWest */
export interface TwoGisBounds {
    readonly northEast: readonly [number, number];
    readonly southWest: readonly [number, number];
}
/** Minimal 2GIS MapGL marker instance @keywords 2gis marker coordinates event destroy */
export interface TwoGisMarkerInstance {
    setCoordinates: (coordinates: readonly [number, number]) => void;
    getCoordinates: () => readonly [number, number];
    on: (event: string, listener: () => void) => void;
    off?: (event: string, listener: () => void) => void;
    destroy: () => void;
}
/** Minimal 2GIS MapGL overlay instance @keywords 2gis overlay polyline polygon circle destroy */
export interface TwoGisOverlayInstance {
    destroy: () => void;
}
/** Minimal 2GIS MapGL map instance @keywords 2gis map center zoom bounds style events destroy */
export interface TwoGisMapInstance {
    getCenter: () => readonly [number, number];
    getZoom: () => number;
    getBounds: () => TwoGisBounds | undefined;
    setCenter: (coordinates: readonly [number, number], options?: Record<string, unknown>) => void;
    setZoom: (zoom: number, options?: Record<string, unknown>) => void;
    fitBounds: (bounds: TwoGisBounds, options?: Record<string, unknown>) => void;
    invalidateSize: () => void;
    setStyleById?: (styleId: string) => void;
    on: (event: string, listener: (payload: TwoGisMapEvent) => void) => void;
    off: (event: string, listener: (payload: TwoGisMapEvent) => void) => void;
    destroy: () => void;
}
/** Minimal 2GIS MapGL SDK namespace exposing map, marker and overlay constructors @keywords 2gis sdk namespace Map Marker HtmlMarker Polyline Polygon Circle */
export interface TwoGisSdk {
    Map: new (element: HTMLElement, options: Record<string, unknown>) => TwoGisMapInstance;
    Marker: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisMarkerInstance;
    HtmlMarker?: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisMarkerInstance;
    Polyline: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisOverlayInstance;
    Polygon: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisOverlayInstance;
    Circle: new (map: TwoGisMapInstance, options: Record<string, unknown>) => TwoGisOverlayInstance;
}
/** Administrative division entry in a 2GIS Catalog response @keywords 2gis catalog adm_div type name */
export interface TwoGisAdmDivItem {
    readonly type?: string;
    readonly name?: string;
}
/** Raw item returned by 2GIS Catalog API 3.0 @keywords 2gis catalog item point address adm_div id name */
export interface TwoGisCatalogItem {
    readonly id?: string;
    readonly name?: string;
    readonly full_name?: string;
    readonly full_address_name?: string;
    readonly address_name?: string;
    readonly building_name?: string;
    readonly country_code?: string;
    readonly type?: string;
    readonly subtype?: string;
    readonly point?: {
        readonly lat?: number;
        readonly lon?: number;
    };
    readonly adm_div?: readonly TwoGisAdmDivItem[];
    readonly address?: {
        readonly postcode?: string;
        readonly components?: readonly {
            readonly type?: string;
            readonly street?: string;
            readonly number?: string;
        }[];
    };
}
/** Envelope returned by 2GIS Catalog API 3.0 including meta status and result items @keywords 2gis catalog response meta code error result items */
export interface TwoGisCatalogResponse {
    readonly meta?: {
        readonly code?: number;
        readonly error?: {
            readonly type?: string;
            readonly message?: string;
        };
    };
    readonly result?: {
        readonly items?: readonly TwoGisCatalogItem[];
    };
}