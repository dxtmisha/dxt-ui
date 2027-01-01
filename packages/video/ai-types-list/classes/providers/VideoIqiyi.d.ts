// md5:ae72de56ecacefa242f4deaabdde2734 true
/** iQIYI embed-only video provider (`isControl() === false`). @keywords iqiyi video embed provider iframe */
export declare class VideoIqiyi extends VideoEmbedAbstract {
    /** Checks whether a source URL belongs to iQIYI. @keywords canHandleUrl url detect iqiyi */
    static canHandleUrl(source: string): boolean;
    /** Parses `open.iqiyi.com/developer/player_js/coopPlayerIndex.html`, `iqiyi.com/v_*.html`, and `iq.com/play/*` URLs. @keywords parseUrl url parse iqiyi embed id */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the iQIYI open platform iframe player URL. @keywords embedUrl iframe player url iqiyi */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'iqiyi'`. @keywords providerName name iqiyi */
    getProviderName(): VideoProviderName;
    /** Returns regions where iQIYI is popular. @keywords regions geo availability iqiyi */
    getRegions(): readonly VideoRegion[];
}