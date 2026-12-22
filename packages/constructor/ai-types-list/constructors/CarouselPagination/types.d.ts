// md5:c4e29ed0d34209a8f1b45f38b1a9162a true
export type CarouselPaginationComponents = CarouselPaginationItemComponentInclude;
/** Available events for the carousel pagination component. @keywords carousel pagination emits events change */
export type CarouselPaginationEmits = CarouselPaginationItemEmitsInclude & ModelEmitsSelected<number> & {
    /** Fires when the active slide changes. @keywords change slide event */
    change: [selected: number];
};
/** Public expose API for the carousel pagination component. @keywords carousel pagination expose api */
export interface CarouselPaginationExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current active slide index. @keywords selected slide index */
    getSelected(): number;
    /** Returns the total item count. @keywords count total */
    getCount(): number;
    /** Sets the active slide index. @keywords set active slide */
    set(selected: number): void;
    /** Advances to the next slide. @keywords next slide */
    next(): void;
    /** Moves to the previous slide. @keywords previous slide */
    previous(): void;
}
/** Available slots for the carousel pagination component. @keywords carousel pagination slots */
export interface CarouselPaginationSlots {
    /** Slot for custom content inside each pagination item. @keywords item slot */
    item?(props: CarouselPaginationItemSlotDefault): any;
    /** Slot for custom rendering of fraction text. @keywords fraction slot */
    fraction?(props: {
        binds: CarouselPaginationFractionBinds;
        active: number;
        total: number;
        text: string;
    }): any;
    /** Slot for custom rendering of progress bar. @keywords progress slot */
    progress?(props: {
        binds: CarouselPaginationProgressBinds;
        active: number;
        total: number;
        percent: number;
    }): any;
}
export type CarouselPaginationClasses = {
    main: ConstrClass;
    item: string;
    fraction: string;
    progress: string;
    progressBar: string;
};