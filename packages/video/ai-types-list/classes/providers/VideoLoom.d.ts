// md5:daef62b10eb7ad260c323b5b83b0534c true
/** Loom embed-only video provider (`isControl() === false`). @keywords loom video embed provider */
export declare class VideoLoom extends VideoEmbedAbstract {
    /** Checks whether the source URL belongs to Loom. @keywords loom canHandleUrl check url */
    static canHandleUrl(source: string): boolean;
    /** Parses `loom.com/share/{id}` and `loom.com/embed/{id}` URLs. @keywords loom parseUrl parse metadata */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Loom iframe embed URL. @keywords loom embed url iframe */
    getEmbedUrl(): string;
    /** Returns configured poster or Loom's CDN thumbnail URL. @keywords loom poster thumbnail cover */
    getPosterUrl(): string | undefined;
    /** Returns canonical provider name `'loom'`. @keywords loom provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where Loom is popular. @keywords loom regions popularity */
    getRegions(): readonly VideoRegion[];
}