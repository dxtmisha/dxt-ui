// md5:da3e12604b277a124d687ac77fe99246 true
type TableOfContentsPropsToken = {};
/** Basic properties of the TableOfContents component. @keywords table-of-contents navigation headings scroll */
export type TableOfContentsPropsBasic = SkeletonPropsInclude & TextTableOfContentsPropsInclude & {
    /** Article headings. */
    list?: readonly TableOfContentsItem[];
    /** Current heading identifier; follows page scroll when unset. */
    selected?: string;
    /** Title above the list. */
    label?: string;
    /** Top-window distance at which a heading becomes current. */
    offset?: number;
    /** Disables scroll observation. */
    observeHide?: boolean;
};
/** Incoming TableOfContents properties. @keywords table-of-contents props */
export type TableOfContentsProps = TableOfContentsPropsBasic & TableOfContentsPropsToken;
/** Default TableOfContents property values. @keywords table-of-contents defaults */
export declare const defaultsTableOfContents: {
    offset: number;
};