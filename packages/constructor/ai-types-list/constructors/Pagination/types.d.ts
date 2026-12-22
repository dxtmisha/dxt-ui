// md5:267383688b6ff2a5766c633b782bd23c true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component dependencies required for Pagination to work. @keywords pagination components dependencies include */
export type PaginationComponents = ButtonComponentInclude & MenuComponentInclude;
/** Available Pagination events. @keywords pagination events emits */
export type PaginationEmits = EventClickEmits & ModelEmits<number> & {
    /** Rows per page update event. @keywords update rows */
    'update:rows': [value: number];
    /** Model rows per page update event. @keywords update modelRows rows */
    'update:modelRows': [value: number];
    /** Show more button click event. @keywords more click show button */
    'more': [event: MouseEvent, options?: EventClickValue];
    /** Lightweight show more event. @keywords moreLite lite show */
    'moreLite': [options?: EventClickValue];
    /** Show previous button click event. @keywords morePrev click previous button */
    'morePrev': [event: MouseEvent, options?: EventClickValue];
    /** Lightweight show previous event. @keywords morePrevLite lite previous */
    'morePrevLite': [options?: EventClickValue];
    /** Rows per page selection event. @keywords rows select count */
    'rows': [event: MouseEvent, options?: EventClickValue];
    /** Lightweight rows selection event. @keywords rowsLite lite select count */
    'rowsLite': [options?: EventClickValue];
};
/** Exposed Pagination API references. @keywords pagination expose api */
export interface PaginationExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available Pagination slots. @keywords pagination slots leading info trailing */
export interface PaginationSlots {
    /** Slot rendered at the very beginning of the component. @keywords slot leading start */
    leading?(props?: Record<string, unknown>): any;
    /** Slot rendered in the middle, before the spacer. @keywords slot info middle */
    info?(props?: Record<string, unknown>): any;
    /** Slot rendered at the very end of the component. @keywords slot trailing end */
    trailing?(props?: Record<string, unknown>): any;
}
/** CSS classes used by Pagination sub-elements. @keywords pagination classes styles */
export type PaginationClasses = {
    /** Main root element class. */
    main: ConstrClass;
    button: string;
    navigation: string;
    more: string;
    morePrev: string;
    info: string;
    menuRows: string;
    menuRowsLabel: string;
    ellipsis: string;
    spacer: string;
};