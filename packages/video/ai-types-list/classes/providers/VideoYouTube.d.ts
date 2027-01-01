// md5:e74d7f062294e9f795d399dc145742eb true
/** YouTube video controller using the official YouTube IFrame Player API; supports youtube.com/watch, youtu.be, embed, shorts, live, and youtube-nocookie.com. @keywords youtube video controller iframe player embed */
export declare class VideoYouTube extends VideoAbstract {
    /** Checks whether the URL belongs to YouTube and yields a valid video ID. @keywords youtube canHandleUrl url validate detect */
    static canHandleUrl(source: string): boolean;
    /** Extracts video ID, playlist ID, start time, and media kind from a YouTube URL. @keywords youtube parseUrl extract id playlist startTime */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns YouTube control capabilities. @keywords youtube capabilities features control */
    getCapabilities(): VideoCapabilities;
    /** Builds the YouTube embed URL with configured player parameters. @keywords youtube embedUrl player parameters */
    getEmbedUrl(): string;
    /** Returns the configured poster or YouTube's standard high-quality thumbnail URL. @keywords youtube poster thumbnail image */
    getPosterUrl(): string | undefined;
    /** Returns the canonical provider name 'youtube'. @keywords youtube provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where YouTube is popular. @keywords youtube regions locales */
    getRegions(): readonly VideoRegion[];
}