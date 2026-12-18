// md5:0505b6f8a2059318665b6e467ce8e21e true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type PaginationComponents = ButtonComponentInclude & MenuComponentInclude;
/** Pagination component emitted events @keywords pagination, emits, events */
export type PaginationEmits = EventClickEmits & ModelEmits<number> & {
    /** Rows per page update event @keywords rows, update */
    'update:rows': [
        value: number
    ];
    /** Model rows per page update event @keywords modelRows, update */
    'update:modelRows': [
        value: number
    ];
    /** Show more button click event @keywords more, click */
    'more': [
        event: MouseEvent,
        options?: EventClickValue
    ];
    /** Lightweight show more event @keywords moreLite */
    'moreLite': [
        options?: EventClickValue
    ];
    /** Show previous button click event @keywords morePrev, click */
    'morePrev': [
        event: MouseEvent,
        options?: EventClickValue
    ];
    /** Lightweight show previous event @keywords morePrevLite */
    'morePrevLite': [
        options?: EventClickValue
    ];
    /** Rows per page selection event @keywords rows, click */
    'rows': [
        event: MouseEvent,
        options?: EventClickValue
    ];
    /** Lightweight rows selection event @keywords rowsLite */
    'rowsLite': [
        options?: EventClickValue
    ];
};
export interface PaginationExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Pagination component slots @keywords pagination, slots */
export interface PaginationSlots {
    /** Slot at the start of the component @keywords slot, leading */
    leading?(props?: Record<string, unknown>): VNode[];
    /** Slot in the middle before the spacer @keywords slot, info */
    info?(props?: Record<string, unknown>): VNode[];
    /** Slot at the end of the component @keywords slot, trailing */
    trailing?(props?: Record<string, unknown>): VNode[];
}
export type PaginationClasses = {
    /** Main root element class */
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