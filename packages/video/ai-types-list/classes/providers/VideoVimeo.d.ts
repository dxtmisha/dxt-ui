// md5:a4944cfade6ff4435a56d43079337afa true
/** Vimeo video controller backed by the official Vimeo player.js SDK. @keywords vimeo video player controller embed */
export declare class VideoVimeo extends VideoAbstract {
    /** Checks whether the given source URL belongs to Vimeo. @keywords vimeo canHandleUrl check support url */
    static canHandleUrl(source: string): boolean;
    /** Parses Vimeo watch, channel, group, manage, ondemand, and player URLs into metadata. @keywords vimeo parseUrl parse url metadata */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns the Vimeo control capabilities. @keywords vimeo capabilities controls features */
    getCapabilities(): VideoCapabilities;
    /** Builds the Vimeo player embed URL. @keywords vimeo embedUrl iframe url player */
    getEmbedUrl(): string;
    /** Returns the canonical provider name 'vimeo'. @keywords vimeo providerName provider name */
    getProviderName(): VideoProviderName;
    /** Returns the regions where Vimeo is popular. @keywords vimeo regions locales countries */
    getRegions(): readonly VideoRegion[];
}