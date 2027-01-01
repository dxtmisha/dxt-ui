// md5:70b6cd842d358a5e5849e38d773e9799 true
export declare class VideoRutube extends VideoAbstract {
    /** Checks whether the URL belongs to Rutube. @keywords rutube url detect provider */
    static canHandleUrl(source: string): boolean;
    /** Parses Rutube public, private (`?p=` token), embed, shorts, and yappy URLs. @keywords rutube parse url private embed shorts yappy */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns Rutube postMessage control capabilities. @keywords rutube capabilities postMessage control */
    getCapabilities(): VideoCapabilities;
    /** Builds the Rutube embed URL preserving private token `p` and player settings. @keywords rutube embed url private token settings */
    getEmbedUrl(): string;
    /** Returns configured poster or Rutube's official thumbnail redirect URL. @keywords rutube poster thumbnail image */
    getPosterUrl(): string | undefined;
    /** Returns canonical provider name `'rutube'`. @keywords rutube provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where Rutube is popular. @keywords rutube regions availability */
    getRegions(): readonly VideoRegion[];
}