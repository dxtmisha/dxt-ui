// md5:d28b8d4865cbca7506653caadc664719 true
/** Twitch video controller supporting VODs, live channels via Twitch Player JS API, and clips (embed-only; `isControl()` returns false). @keywords twitch video controller vod live clip embed */
export declare class VideoTwitch extends VideoAbstract {
    /** Checks whether a URL belongs to Twitch. @keywords twitch url support canHandle */
    static canHandleUrl(source: string): boolean;
    /** Parses Twitch VOD, clip, and live channel URLs into metadata. @keywords twitch parse url vod clip live */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns capabilities by media type: clip is embed-only, live omits seek, video enables full SDK control. @keywords twitch capabilities clip live seek */
    getCapabilities(): VideoCapabilities;
    /** Builds the Twitch embed URL for VODs, live channels, or clips. @keywords twitch embed url vod live clip */
    getEmbedUrl(): string;
    /** Returns the canonical provider name `'twitch'`. @keywords twitch provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where Twitch is popular. @keywords twitch regions popularity */
    getRegions(): readonly VideoRegion[];
}