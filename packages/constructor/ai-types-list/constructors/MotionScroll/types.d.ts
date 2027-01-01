// md5:d1088e0de113a933fe1189bfd465c943 true
/** Component dependencies required for MotionScroll. @keywords motion scroll components dependencies */
export type MotionScrollComponents = ScrollbarComponentInclude;
/** Available events for MotionScroll. @keywords motion scroll emits events reachTop reachBottom pageChange */
export type MotionScrollEmits = ModelEmitsPage<number> & {
    /** Emitted when the top edge triggers a page decrement. @keywords reachTop scroll top event */
    reachTop: [event: MotionScrollEvent];
    /** Emitted when the bottom edge triggers a page increment. @keywords reachBottom scroll bottom event */
    reachBottom: [event: MotionScrollEvent];
    /** Emitted whenever the active page changes. @keywords pageChange scroll page event */
    pageChange: [event: MotionScrollEvent];
};
/** Exposed properties and methods of MotionScroll. @keywords motion scroll expose api */
export interface MotionScrollExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Gets the active page index. @keywords getPage page index */
    getPage(): number;
    /** Sets the active page index clamped within bounds. @keywords setPage page index bounds */
    setPage(page: number): void;
    /** Scrolls the element matching data-motion-scroll-page into view. @keywords scrollToPage navigate scroll */
    scrollToPage(page: number): void;
    /** Scrolls smoothly or immediately to the top edge. @keywords scrollToTop top edge */
    scrollToTop(): void;
    /** Scrolls smoothly or immediately to the bottom edge. @keywords scrollToBottom bottom edge */
    scrollToBottom(): void;
    /** Checks whether the active page is at or below minPage. @keywords isAtMin min boundary check */
    isAtMin(): boolean;
    /** Checks whether the active page is at or above maxPage. @keywords isAtMax max boundary check */
    isAtMax(): boolean;
}
/** Available slots for MotionScroll. @keywords motion scroll slots */
export interface MotionScrollSlots {
    /** Default scrollable content slot. @keywords default slot content */
    default?(props: MotionScrollSlot): any;
}
/** CSS class map for MotionScroll elements. @keywords motion scroll classes styling */
export type MotionScrollClasses = {
    /** Root element classes. @keywords main root class */
    main: ConstrClass;
    content: string;
    sentinelTop: string;
    sentinelBottom: string;
};