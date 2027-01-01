// md5:c386673465122dc14ac8e841fc659507 true
type MotionScrollPropsToken = {
    disabled?: boolean;
};
/** Basic properties of the MotionScroll component. @keywords motion scroll basic props */
export type MotionScrollPropsBasic = ModelPropsPage<number> & ScrollbarPropsInclude & {
    /** Minimum allowed page index. @keywords minPage minimum page index */
    minPage?: number;
    /** Maximum allowed page index. @keywords maxPage maximum page index */
    maxPage?: number;
    /** Number of pages shifted per edge trigger. @keywords step pages edge trigger */
    step?: number;
    /** IntersectionObserver rootMargin around the scroll container. @keywords threshold rootMargin intersection observer */
    threshold?: string;
    /** Preserves visual scroll offset when prepending content at top. @keywords preserveScroll scroll offset prepend */
    preserveScroll?: boolean;
    /** Root HTML tag name. @keywords tag root element html */
    tag?: string;
};
export type MotionScrollProps = MotionScrollPropsBasic & MotionScrollPropsToken;
/** Default values for MotionScroll props. @keywords defaults motion scroll */
export declare const defaultsMotionScroll: MotionScrollProps;