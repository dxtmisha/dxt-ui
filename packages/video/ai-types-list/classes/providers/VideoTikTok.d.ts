// md5:9e1dffaec7534e0efae6a555335df471 true
/** TikTok video controller using the Embed Player v1 `postMessage` protocol with strict origin and `event.source` isolation. @keywords tiktok video player embed postmessage controller */
export declare class VideoTikTok extends VideoAbstract {
    /** Checks whether the source URL belongs to TikTok. @keywords tiktok url handle canHandleUrl */
    static canHandleUrl(source: string): boolean;
    /** Parses TikTok share, player v1, embed v2, and mobile video URLs. @keywords tiktok parse url video embed player */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns TikTok postMessage control capabilities. @keywords tiktok capabilities controls postmessage */
    getCapabilities(): VideoCapabilities;
    /** Builds the TikTok Embed Player v1 URL. @keywords tiktok embed url player */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'tiktok'`. @keywords tiktok provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where TikTok is dominant. @keywords tiktok regions popularity */
    getRegions(): readonly VideoRegion[];
}