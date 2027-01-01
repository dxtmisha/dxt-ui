// md5:2766b6a8c1bdb7049367c8ff18df0031 true
export declare class VideoWistia extends VideoAbstract {
    /** Checks whether a URL belongs to Wistia. @keywords wistia url check provider detect */
    static canHandleUrl(source: string): boolean;
    /** Parses a Wistia share, embed, or `wi.st` short URL into video metadata. @keywords wistia parse url embed share wist short */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns Wistia capability flags. @keywords wistia capabilities features */
    getCapabilities(): VideoCapabilities;
    /** Builds the Wistia iframe embed URL. @keywords wistia embed url iframe */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'wistia'`. @keywords wistia provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where Wistia is popular. @keywords wistia regions popularity */
    getRegions(): readonly VideoRegion[];
}