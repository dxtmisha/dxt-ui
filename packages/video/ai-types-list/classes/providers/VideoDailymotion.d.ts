// md5:a3f109ae504ad720d0b51482c2c8bdeb true
/**
 * Dailymotion video controller that returns `isControl() === true` when a Dailymotion Studio `playerId` is available (URL or `providerOptions.dailymotion.playerId`) and uses the Dailymotion Web SDK; otherwise falls back to standard embed mode. @keywords dailymotion video provider controller embed sdk playerId
 */
export declare class VideoDailymotion extends VideoAbstract {
    /** Checks whether a source URL belongs to Dailymotion. @keywords dailymotion canHandleUrl source url detect */
    static canHandleUrl(source: string): boolean;
    /** Parses `dailymotion.com/video`, `dai.ly`, `embed/video`, and `geo.dailymotion.com/player` URLs into video metadata. @keywords dailymotion parseUrl url metadata videoId */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns SDK capabilities when `playerId` is available, otherwise embed-only capabilities. @keywords dailymotion capabilities sdk embed control */
    getCapabilities(): VideoCapabilities;
    /** Builds the Dailymotion embed URL. @keywords dailymotion embedUrl iframe url */
    getEmbedUrl(): string;
    /** Returns the configured poster or Dailymotion's official thumbnail redirect URL. @keywords dailymotion poster thumbnail image url */
    getPosterUrl(): string | undefined;
    /** Returns the canonical provider name `'dailymotion'`. @keywords dailymotion providerName name identifier */
    getProviderName(): VideoProviderName;
    /** Returns regions where Dailymotion is popular. @keywords dailymotion regions geo availability */
    getRegions(): readonly VideoRegion[];
}