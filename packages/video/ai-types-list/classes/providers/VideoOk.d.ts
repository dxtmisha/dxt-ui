// md5:bd0c5e42b2d47bff4c3f77c41340c84a true
/**
 * OK.ru (Odnoklassniki) embed-only video provider (`isControl() === false`).
 * @keywords ok.ru, odnoklassniki, video provider, embed only, social video
 */
export declare class VideoOk extends VideoEmbedAbstract {
    /**
     * Checks whether a source URL belongs to OK.ru.
     * @keywords canHandleUrl, url detection, ok.ru, support check
     */
    static canHandleUrl(source: string): boolean;
    /**
     * Parses `ok.ru/video`, `ok.ru/videoembed`, `ok.ru/live`, and `odnoklassniki.ru/video` URLs.
     * @keywords parseUrl, url parsing, videoembed, live, odnoklassniki, metadata
     */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /**
     * Builds the OK.ru embed URL.
     * @keywords getEmbedUrl, embed url, iframe, ok.ru
     */
    getEmbedUrl(): string;
    /**
     * Returns the canonical provider name `'ok'`.
     * @keywords getProviderName, provider id, ok
     */
    getProviderName(): VideoProviderName;
    /**
     * Returns the regions where OK.ru is popular.
     * @keywords getRegions, region list, popularity, geo
     */
    getRegions(): readonly VideoRegion[];
}