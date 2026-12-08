// md5:3ea7e8936f26808fae025706b53719e6 true
type HorizontalScrollPropsToken = {
    bleed?: boolean;
    align?: 'block' | 'center' | 'left' | 'right';
};
export type HorizontalScrollPropsBasic = {
    /** Whether the scroll area is flush with the edges */
    bleed?: boolean;
    /** HTML tag for the scroll element */
    tag?: string;
};
/** Horizontal scroll properties @keywords horizontal, scroll, props */
export type HorizontalScrollProps = HorizontalScrollPropsBasic & HorizontalScrollPropsToken;
/** Default values for horizontal scroll @keywords horizontal, scroll, defaults */
export declare const defaultsHorizontalScroll: {
    bleed: boolean;
    align: string;
    tag: string;
};