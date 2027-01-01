// md5:4b6e18c69fd49a9780b29ced8bd1452d true
/**
 * Tencent Video (`v.qq.com`) embed-only video provider (`isControl() === false`).
 * @keywords tencent v.qq.com video embed provider
 */
export declare class VideoTencent extends VideoEmbedAbstract {
    /** Checks whether the source URL belongs to Tencent Video. @keywords canHandleUrl match source support */
    static canHandleUrl(source: string): boolean;
    /** Parses `v.qq.com/x/page/{vid}.html`, `/x/cover/{cid}/{vid}.html`, and `/txp/iframe/player.html?vid={vid}`. @keywords parseUrl parse vid cid cover txp */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Tencent Video `txp` iframe player URL. @keywords embed url iframe txp player */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'tencent'`. @keywords provider name tencent */
    getProviderName(): VideoProviderName;
    /** Returns regions where Tencent Video is popular. @keywords regions popularity cn */
    getRegions(): readonly VideoRegion[];
}