// md5:87446b5a1c32877d030d5ec61abf94a7 true
/**
 * Bunny Stream video controller backed by the Player.js SDK (`playerjs-latest.min.js`).
 * @keywords video, bunny-stream, player.js, controller, embed, provider
 */
export declare class VideoBunnyStream extends VideoAbstract {
    /** Checks whether the source URL belongs to Bunny Stream. @keywords canHandleUrl, bunny-stream, url, match, detect */
    static canHandleUrl(source: string): boolean;
    /** Parses Bunny Stream embed and play URLs (`/{embed|play}/{libraryId}/{videoId}`). @keywords parseUrl, bunny-stream, url, parse, libraryId, videoId */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns Bunny Stream control capabilities. @keywords capabilities, bunny-stream, control, flags */
    getCapabilities(): VideoCapabilities;
    /** Builds the Bunny Stream iframe embed URL. @keywords embed, url, iframe, bunny-stream */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'bunny-stream'`. @keywords provider, name, bunny-stream */
    getProviderName(): VideoProviderName;
    /** Returns regions where Bunny Stream is popular. @keywords regions, popularity, bunny-stream */
    getRegions(): readonly VideoRegion[];
}