// md5:fceb205f40256388cae02abce2744c70 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CarouselComponents = ButtonComponentInclude & CarouselItemComponentInclude & CarouselPaginationComponentInclude;
/** Carousel emitted events. @keywords carousel events emits change reach scroll autoplay */
export type CarouselEmits = ModelEmitsSelected<number> & EventClickEmits & {
    /** Active slide changed. @keywords carousel change slide */
    change: [selected: number, detail: CarouselChangeDetail];
    /** Scroll reached start edge. @keywords carousel reachStart start */
    reachStart: [];
    /** Scroll reached end edge. @keywords carousel reachEnd end */
    reachEnd: [];
    /** Track scroll updated. @keywords carousel scroll track */
    scroll: [detail: CarouselScrollDetail];
    /** Autoplay playing state changed. @keywords carousel autoplayChange playing */
    autoplayChange: [playing: boolean];
};
/** Carousel public exposed API. @keywords carousel expose api controls navigation autoplay */
export interface CarouselExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns current 1-based selected slide index. @keywords carousel selected index getSelected */
    getSelected(): number;
    /** Returns total slide count. @keywords carousel count getCount */
    getCount(): number;
    /** Returns visible slide count. @keywords carousel visible count getVisibleCount */
    getVisibleCount(): number;
    /** Navigates to specified 1-based slide index. @keywords carousel navigate set */
    set(selected: number, behavior?: ScrollBehavior): void;
    /** Advances to next slide or step. @keywords carousel next */
    next(): void;
    /** Moves to previous slide or step. @keywords carousel previous */
    previous(): void;
    /** Navigates to first slide. @keywords carousel first */
    first(): void;
    /** Navigates to last reachable slide. @keywords carousel last */
    last(): void;
    /** Starts autoplay. @keywords carousel autoplay play */
    play(): void;
    /** Pauses autoplay. @keywords carousel autoplay pause */
    pause(): void;
    /** Toggles autoplay playing state. @keywords carousel autoplay toggle */
    toggleAutoplay(): void;
    /** Returns whether autoplay is active. @keywords carousel autoplay isPlaying */
    isPlaying(): boolean;
    /** Returns whether track is at start edge. @keywords carousel start isStart */
    isStart(): boolean;
    /** Returns whether track is at end edge. @keywords carousel end isEnd */
    isEnd(): boolean;
    /** Recalculates track geometry and layout metrics. @keywords carousel update layout */
    update(): void;
}
/** Carousel slots. @keywords carousel slots default item previous next autoplay pagination */
export interface CarouselSlots {
    /** Default slide content slot. @keywords carousel slots default */
    default?(props: CarouselSlotDefault): any;
    /** Slot for customizing each slide from list. @keywords carousel slots item */
    item?(props: CarouselSlotItem): any;
    /** Custom previous control button slot. @keywords carousel slots previous */
    previous?(props: CarouselSlotControl): any;
    /** Custom next control button slot. @keywords carousel slots next */
    next?(props: CarouselSlotControl): any;
    /** Custom autoplay toggle button slot. @keywords carousel slots autoplay */
    autoplay?(props: CarouselSlotAutoplay): any;
    /** Custom pagination component slot. @keywords carousel slots pagination */
    pagination?(props: CarouselSlotPagination): any;
    /** Dynamic named slots matched by item.index. @keywords carousel slots dynamic index */
    [key: string]: ((props: any) => any) | undefined;
}
export type CarouselClasses = {
    /** Root element classes. @keywords carousel classes main */
    main: ConstrClass;
    viewport: string;
    track: string;
    item: string;
    controls: string;
    previous: string;
    next: string;
    autoplay: string;
    pagination: string;
};