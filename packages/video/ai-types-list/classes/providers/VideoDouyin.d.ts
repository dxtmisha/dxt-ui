// md5:fe0836164637f96dbbe8260889645031 true
/** Douyin embed-only video provider (`isControl() === false`). @keywords douyin video provider embed */
export declare class VideoDouyin extends VideoEmbedAbstract {
    /** Checks whether a source URL belongs to Douyin. @keywords canHandleUrl douyin url check */
    static canHandleUrl(source: string): boolean;
    /** Parses `douyin.com/video/{id}`, `open.douyin.com/player/video?vid={id}`, and `iesdouyin.com/share/video/{id}` URLs. @keywords parseUrl douyin url parse id */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Douyin open platform iframe player URL. @keywords embed url iframe douyin open platform */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'douyin'`. @keywords provider name douyin id */
    getProviderName(): VideoProviderName;
    /** Returns regions where Douyin is popular. @keywords regions douyin geo */
    getRegions(): readonly VideoRegion[];
}