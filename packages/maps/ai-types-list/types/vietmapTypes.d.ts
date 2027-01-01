// md5:24ac701ee9dca62cc46cb0264213d41f true
/** Options for loading the Vietmap (Vietnam) map SDK. @keywords vietmap loader options apiKey restUrl */
export interface VietmapLoaderOptions extends MapLoaderOptions {
    readonly apiKey: string;
    readonly restUrl?: string;
}
/** Administrative boundary entry returned by Vietmap (type, id, name, prefix, full_name). @keywords vietmap boundary administrative division */
export interface VietmapBoundaryItem {
    readonly type?: number;
    readonly id?: number;
    readonly name?: string;
    readonly prefix?: string;
    readonly full_name?: string;
}
/** Raw place result returned by Vietmap API v3 (name, display, address, coordinates, categories, boundaries). @keywords vietmap place geocoding search */
export interface VietmapRawPlace {
    readonly ref_id?: string;
    readonly name?: string;
    readonly display?: string;
    readonly address?: string;
    readonly hs_num?: string;
    readonly street?: string;
    readonly ward?: string;
    readonly district?: string;
    readonly city?: string;
    readonly lat?: number;
    readonly lng?: number;
    readonly distance?: number;
    readonly categories?: readonly string[];
    readonly boundaries?: readonly VietmapBoundaryItem[];
}