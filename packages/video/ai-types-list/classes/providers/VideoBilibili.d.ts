// md5:6bde60f13e0c849d24f152965e15227b true
/** Bilibili embed-only video provider (`isControl() === false`). Supports `bvid`, `aid`, `cid`, `p` (page), `danmaku`, `high_quality`, `autoplay`, `muted`, and `t`. @keywords bilibili video embed provider */
export declare class VideoBilibili extends VideoEmbedAbstract {
    /** Checks whether the source URL belongs to Bilibili. @keywords canHandleUrl bilibili url check */
    static canHandleUrl(source: string): boolean;
    /** Parses `bilibili.com/video/BV...`, `/video/av...`, and `player.bilibili.com/player.html` URLs. @keywords parseUrl bilibili parse video url */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Bilibili external iframe player URL. @keywords getEmbedUrl embed iframe player url */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'bilibili'`. @keywords getProviderName provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where Bilibili is popular. @keywords getRegions regions bilibili */
    getRegions(): readonly VideoRegion[];
}