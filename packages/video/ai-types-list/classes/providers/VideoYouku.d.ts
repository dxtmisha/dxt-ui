// md5:d8b4270772089526a717c85635305092 true
/** Youku embed-only video provider (`isControl() === false`). @keywords youku video embed provider */
export declare class VideoYouku extends VideoEmbedAbstract {
    /** Checks whether the source URL belongs to Youku. @keywords youku canHandleUrl url check */
    static canHandleUrl(source: string): boolean;
    /** Parses `v.youku.com/v_show/id_*.html`, `m.youku.com/video/id_*.html`, and `player.youku.com/embed/*`. @keywords youku parseUrl parse metadata */
    static parseUrl(source: string): VideoParsedSource | undefined;
    /** Builds the Youku iframe embed URL. @keywords youku embed url iframe */
    getEmbedUrl(): string;
    /** Returns canonical provider name `'youku'`. @keywords youku provider name */
    getProviderName(): VideoProviderName;
    /** Returns regions where Youku is popular. @keywords youku regions popularity */
    getRegions(): readonly VideoRegion[];
}