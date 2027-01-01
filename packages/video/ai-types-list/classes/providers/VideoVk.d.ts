// md5:9dc6f494ec23de186e53b7aaca220554 true
/** VK Video (`vk.com`/`vkvideo.ru`) controller backed by the `VK.VideoPlayer` JS API (`js_api=1`). @keywords vk video video_vk js_api video_ext controller provider */
export declare class VideoVk extends VideoAbstract {
    /** Checks whether the source URL belongs to VK Video (`vk.com`/`vkvideo.ru`). @keywords vk video canHandleUrl supports url detect */
    static canHandleUrl(source: string): boolean;
    /** Parses `vk.com`/`vkvideo.ru` video, clip, and `video_ext.php` URLs (including negative `oid` and `hash`). @keywords vk video parseUrl parse metadata oid hash clip */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns VK VideoPlayer capability flags. @keywords vk video capabilities flags controls */
    getCapabilities(): VideoCapabilities;
    /** Builds the VK `video_ext.php` embed URL with `js_api=1`. @keywords vk video embed url video_ext js_api */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'vk'`. @keywords vk provider name id */
    getProviderName(): VideoProviderName;
    /** Returns regions where VK Video is popular. @keywords vk regions popularity countries */
    getRegions(): readonly VideoRegion[];
}