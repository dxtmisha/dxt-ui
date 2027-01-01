// md5:2357bce02cb90daa7817d36fb467381d true
/**
 * Facebook Video embed-only provider (`isControl() === false`); validates that the embedded `href` points to a Facebook hostname. @keywords facebook video embed provider iframe
 */
export declare class VideoFacebook extends VideoEmbedAbstract {
    /** Checks whether a URL belongs to Facebook Video. @keywords facebook video canHandleUrl detect support */
    static canHandleUrl(source: string): boolean;
    /** Parses Facebook `/videos/`, `/watch/?v=`, `/reel/`, `fb.watch/`, and `/plugins/video.php?href=` URLs. @keywords facebook video parseUrl extract metadata */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Facebook `plugins/video.php` iframe embed URL. @keywords facebook video embedUrl iframe plugins */
    getEmbedUrl(): string;
    /** Returns the canonical provider name `'facebook'`. @keywords facebook provider name canonical */
    getProviderName(): VideoProviderName;
    /** Returns regions where Facebook Video is popular. @keywords facebook video regions popularity */
    getRegions(): readonly VideoRegion[];
}