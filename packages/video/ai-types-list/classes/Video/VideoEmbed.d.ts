// md5:57b0ca9437763027919fd46c07bc7085 true
/**
 * SSR-safe helpers for URL safety checks, query URL building, safe iframe/video attribute normalization, HTML markup serialization, and iframe DOM creation. @keywords VideoEmbed URL safety iframe video SSR HTML serialization DOM
 */
export declare class VideoEmbed {
    /** Checks whether a URL is safe for `src` or `poster`; rejects `javascript:`, `vbscript:`, `data:text/html`, and ASCII control characters. @keywords URL safety src poster validation */
    static isSafeUrl(url: string, allowMediaData?: boolean): boolean;
    /** Serializes `<iframe>` or `<video>` attributes into safe HTML markup; returns an empty string when `src` is missing or unsafe. @keywords HTML serialization iframe video markup */
    static buildHtml(tag: 'iframe' | 'video', attributes: Record<string, string | boolean | undefined>): string;
    /** Builds normalized safe attributes for an `<iframe>` embed from a URL, options, and provider defaults. @keywords iframe attributes embed normalization */
    static buildIframeAttributes(embedUrl: string, options?: VideoEmbedOptions, defaults?: Record<string, string | boolean | undefined>): Record<string, string | boolean | undefined>;
    /** Composes a URL by appending query parameters and an optional hash fragment. @keywords URL query parameters hash fragment */
    static buildUrl(baseUrl: string, parameters?: Record<string, string | number | boolean | undefined>, hashFragment?: string): string;
    /** Builds normalized safe attributes for a native HTML5 `<video>` element. @keywords video attributes HTML5 media normalization */
    static buildVideoAttributes(sourceUrl: string, config: VideoConfig, options?: VideoEmbedOptions): Record<string, string | boolean | undefined>;
    /** Creates an `HTMLIFrameElement` from safe attributes; returns `undefined` in SSR or when `src` is unsafe. @keywords iframe DOM element SSR create */
    static createIframeElement(attributes: Record<string, string | boolean | undefined>): HTMLIFrameElement | undefined;
}