// md5:4ff8d5b81e523ad3e5e16ce5ce304cdc true
/** Token properties of the scrollbar: visibility, dividers, inversion, and size mode. @keywords scrollbar tokens props visible divider inverse standard */
type ScrollbarPropsToken = {
    visible?: boolean;
    divider?: boolean;
    dividerTop?: boolean;
    dividerBottom?: boolean;
    dividerHide?: boolean;
    inverse?: boolean;
    standard?: boolean;
};
/** Base scrollbar properties. @keywords scrollbar props base tag element */
export type ScrollbarPropsBasic = {
    /** HTML tag of the scrollbar element. */
    tag?: string;
};
/** Incoming scrollbar properties combining base props and tokens. @keywords scrollbar props incoming */
export type ScrollbarProps = ScrollbarPropsBasic & ScrollbarPropsToken;
/** Default scrollbar property values. @keywords scrollbar defaults values */
export declare const defaultsScrollbar: {
    tag: string;
};
export {};