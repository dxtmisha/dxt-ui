// md5:f098bc7cc2436f4f932b5d45d092e6df true
/**
 * Direct HTML5 `<video>` controller supporting MP4, WebM, OGG, HLS/DASH URLs, `blob:`, and `data:video/` sources; accepts a container element (creates `<video>`) or an existing `HTMLVideoElement`. @keywords video player direct html5 mp4 webm ogg hls dash blob data url controller
 */
export declare class VideoDirect extends VideoAbstract {
    /** Checks whether a source URL represents a direct video file or media stream URL. @keywords canHandleUrl direct video url detect validate */
    static canHandleUrl(source: string): boolean;
    /** Parses any safe direct video URL, including extension-less signed CDN URLs. @keywords parseUrl direct video url metadata signed cdn */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Returns full control capabilities for direct HTML5 video. @keywords capabilities direct video controls */
    getCapabilities(): VideoCapabilities;
    /** Returns the direct media URL. @keywords embed url direct source media */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'direct'`. @keywords provider name direct canonical */
    getProviderName(): VideoProviderName;
    /** Returns all regions supported for direct files. @keywords regions direct files supported */
    getRegions(): readonly VideoRegion[];
}