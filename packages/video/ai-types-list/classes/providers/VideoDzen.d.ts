// md5:802d3d3543f38a90061477add3cf94f1 true
/** Dzen (Yandex/Dzen) embed-only video provider (`isControl() === false`). */
export declare class VideoDzen extends VideoEmbedAbstract {
    /** Checks whether the source URL belongs to Dzen. @keywords dzen canHandleUrl supported url check */
    static canHandleUrl(source: string): boolean;
    /** Parses `dzen.ru/video/watch/{id}`, `/embed/{id}`, and `/shorts/{id}` URLs into video metadata. @keywords dzen parseUrl parse video shorts embed id */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Dzen embed URL. @keywords dzen embed url build getEmbedUrl */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'dzen'`. @keywords dzen provider name canonical */
    getProviderName(): VideoProviderName;
    /** Returns regions where Dzen is popular. @keywords dzen regions popularity list */
    getRegions(): readonly VideoRegion[];
}