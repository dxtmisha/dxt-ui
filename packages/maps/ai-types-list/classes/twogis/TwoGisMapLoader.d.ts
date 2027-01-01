// md5:64117649dbc26da7c6381c71e417560f true
/** Default 2GIS Catalog API 3.0 base URL. @keywords 2gis catalog api url base endpoint default */
export declare const DEFAULT_TWOGIS_CATALOG_URL = "https://catalog.api.2gis.com/3.0/";
/** Loader for 2GIS MapGL JS API and Catalog API 3.0. @keywords 2gis mapgl catalog loader sdk init */
export declare class TwoGisMapLoader extends MapLoaderAbstract<TwoGisSdk, TwoGisLoaderOptions> {
    /** Returns the 2GIS MapGL API key. @keywords 2gis api key mapgl credentials get */
    getApiKey(): string;
    /** Returns the 2GIS Catalog API key. @keywords 2gis catalog api key credentials get */
    getCatalogApiKey(): string;
    /** Returns the 2GIS Catalog API base URL. @keywords 2gis catalog api base url endpoint get */
    getCatalogUrl(): string;
}