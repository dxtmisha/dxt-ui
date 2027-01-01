// md5:b3176a6576c753ec82d2ebac7a9f40d9 true
import type { ConstrBind } from '@dxtmiha/functional';

/** Direction for automatic slide playback. @keywords carousel autoplay direction next previous */
export type CarouselAutoplayDirection = 'next' | 'previous';

/** Payload of the change event emitted when the active slide changes. @keywords carousel change event selected previous total visible */
export type CarouselChangeDetail = {
    /** Current 1-based selected slide index. */
    selected: number;
    /** Previous 1-based selected slide index. */
    previous: number;
    /** Total slide count. */
    total: number;
    /** Number of visible slides. */
    visible: number;
};

/** Payload of the scroll event emitted on track scrolling. @keywords carousel scroll event offset progress isStart isEnd */
export type CarouselScrollDetail = {
    /** Current horizontal scroll offset in pixels. */
    scrollLeft: number;
    /** Current vertical scroll offset in pixels. */
    scrollTop: number;
    /** Whether the track is scrolled to its start edge. */
    isStart: boolean;
    /** Whether the track is scrolled to its end edge. */
    isEnd: boolean;
    /** Normalized scroll progress between 0 and 1. */
    progress: number;
};

/** Scoped slot properties for navigation arrow controls. @keywords carousel slot control navigation disabled onClick */
export type CarouselSlotControl = {
    /** Whether the control button is disabled. */
    disabled: boolean;
    /** Whether the carousel is at the start edge. */
    isStart: boolean;
    /** Whether the carousel is at the end edge. */
    isEnd: boolean;
    /** Click handler triggering navigation. */
    onClick: () => void;
};

/** Scoped slot properties for the autoplay toggle control. @keywords carousel slot autoplay toggle playing onClick */
export type CarouselSlotAutoplay = {
    /** Whether autoplay is currently running. */
    playing: boolean;
    /** Click handler toggling autoplay state. */
    onClick: () => void;
};

/** Scoped slot properties for custom pagination rendering. @keywords carousel slot pagination selected count set */
export type CarouselSlotPagination = {
    /** Current 1-based pagination index. */
    selected: number;
    /** Total pagination count. */
    count: number;
    /** Callback selecting a pagination stop. */
    set: (index: number) => void;
};

/** Scoped slot properties for the default slot. @keywords carousel slot default selected total visible isStart isEnd isPlaying set next previous */
export type CarouselSlotDefault = {
    /** Current 1-based selected slide index. */
    selected: number;
    /** Total slide count. */
    total: number;
    /** Number of visible slides. */
    visible: number;
    /** Whether the carousel is at the start edge. */
    isStart: boolean;
    /** Whether the carousel is at the end edge. */
    isEnd: boolean;
    /** Whether autoplay is currently running. */
    isPlaying: boolean;
    /** Callback navigating to a slide index. */
    set: (index: number) => void;
    /** Advances to the next slide or step. */
    next: () => void;
    /** Moves to the previous slide or step. */
    previous: () => void;
};

/** Scoped slot properties for list item and named index slots. @keywords carousel slot item list index item */
export type CarouselSlotItem = CarouselItemSlotDefault & {
    /** Source slide item from the list. */
    item: CarouselItemListItem;
    /** Zero-based slide index in the list. */
    index: number;
};

/** Interface for connecting the Carousel component. @keywords carousel component include props connection */
export type CarouselComponentInclude = {
    /** Carousel component configuration. */
    carousel?: object;
};

/** Props for embedding Carousel attributes inside another component. @keywords carousel props include carouselAttrs ConstrBind */
export type CarouselPropsInclude<Carousel extends CarouselPropsBasic = CarouselPropsBasic> = {
    /** Bound attributes passed directly to Carousel. */
    carouselAttrs?: ConstrBind<Carousel>;
};