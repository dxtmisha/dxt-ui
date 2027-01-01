// md5:3975807e644badd97b3b568e4862e101 true
/** Direction of infinite scroll page transition; `'previous'` or `'next'`. @keywords motion scorll direction navigation page transition */
export type MotionScrollDirection = 'previous' | 'next';
/** Payload emitted when the active scroll page changes. @keywords motion scroll event page change direction */
export type MotionScrollEvent = {
    /** New active page index. */
    page: number;
    /** Previous active page index. */
    previousPage: number;
    /** Direction of the scroll transition. */
    direction: MotionScrollDirection;
};
/** Scoped slot payload for default slot content. @keywords motion scroll slot page bounds scrollToPage */
export type MotionScrollSlot = {
    /** Active page index. */
    page: number;
    /** Whether the minimum page boundary is reached. */
    isAtMin: boolean;
    /** Whether the maximum page boundary is reached. */
    isAtMax: boolean;
    /** Scrolls the container to the given page marker. */
    scrollToPage(page: number): void;
};
/** Component map for including MotionScroll. @keywords motion scroll component include map */
export type MotionScrollComponentInclude = {
    /** MotionScroll component configuration. */
    motionScroll?: object;
};
/** Events forwarded by MotionScrollInclude. @keywords motion scroll emits include pageChange reachTop reachBottom */
export type MotionScrollEmitsInclude = {
    /** Emitted when the active page changes. */
    pageChange: [
        event: MotionScrollEvent
    ];
    /** Emitted when reaching the top boundary. */
    reachTop: [
        event: MotionScrollEvent
    ];
    /** Emitted when reaching the bottom boundary. */
    reachBottom: [
        event: MotionScrollEvent
    ];
};
/** Exposed API returned by MotionScrollInclude. @keywords motion scroll expose include element */
export interface MotionScrollExposeInclude extends MotionScrollExpose {
    /** Returns the underlying MotionScroll component instance. */
    getMotionScrollElement(): ConstrBind<MotionScrollExpose> | undefined;
}
/** Shared parent properties forwarded to an embedded MotionScroll component. @remarks Generic over the MotionScroll props contract. @keywords motion scroll props include parent attrs */
export type MotionScrollPropsInclude<MotionScroll extends MotionScrollProps = MotionScrollProps> = {
    /** Additional attributes forwarded to MotionScroll. */
    motionScrollAttrs?: ConstrBind<MotionScroll>;
};