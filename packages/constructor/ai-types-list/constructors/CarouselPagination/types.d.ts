// md5:cd54d63f2d8d078551ac4e0b406d0352 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type CarouselPaginationComponents = CarouselPaginationItemComponentInclude;

export type CarouselPaginationEmits = CarouselPaginationItemEmitsInclude & ModelEmitsSelected<number> & {
    change: [selected: number];
};

/** Carousel pagination exposed component methods. @keywords expose, pagination, controls */
export interface CarouselPaginationExpose {
    /** Returns current active slide index. @keywords current, active, slide, index */
    getSelected(): number;
    /** Returns total count of slides. @keywords total, count, slides */
    getCount(): number;
    /** Sets the active slide by index. @keywords set, select, slide */
    set(selected: number): void;
    /** Navigates to the next slide. @keywords next, slide */
    next(): void;
    /** Navigates to the previous slide. @keywords previous, prev, slide */
    previous(): void;
}

/** Slot definitions for carousel pagination. @keywords slots, pagination, render */
export interface CarouselPaginationSlots {
    /** Slot for custom content inside each pagination item. */
    item?(props: CarouselPaginationItemSlotDefault): VNode[];
    /** Slot for custom rendering of fraction text. */
    fraction?(props: {
        binds: CarouselPaginationFractionBinds;
        active: number;
        total: number;
        text: string;
    }): VNode[];
    /** Slot for custom rendering of progress bar. */
    progress?(props: {
        binds: CarouselPaginationProgressBinds;
        active: number;
        total: number;
        percent: number;
    }): VNode[];
}

export type CarouselPaginationClasses = {
    main: ConstrClass;
    item: string;
    fraction: string;
    progress: string;
    progressBar: string;
};