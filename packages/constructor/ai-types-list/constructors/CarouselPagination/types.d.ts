// md5:3e688cb746ae1f7c3fb06f3779e621f4 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type CarouselPaginationComponents = {};

export type CarouselPaginationEmits = ModelEmitsSelected<number> & {
    change: [selected: number];
    click: [event: MouseEvent, selected: number];
    clickLite: [selected: number];
};

export interface CarouselPaginationExpose {
    /** Returns current active slide index. @keywords current, active, slide, get */
    getSelected(): number;
    /** Returns total number of slides. @keywords count, total, slides */
    getCount(): number;
    /** Sets active slide by index. @keywords set, active, slide */
    set(selected: number): void;
    /** Advances to next slide. @keywords next, advance, forward */
    next(): void;
    /** Moves to previous slide. @keywords previous, back */
    previous(): void;
}

export interface CarouselPaginationSlots {
    /** Custom rendering for pagination bullet or item. @keywords slot, item, bullet */
    item?(props: {
        binds: CarouselPaginationItemBinds;
        item: CarouselPaginationItem;
        index: number;
    }): VNode[];
    /** Custom rendering for fraction indicator. @keywords slot, fraction, counter */
    fraction?(props: {
        binds: CarouselPaginationFractionBinds;
        active: number;
        total: number;
        text: string;
    }): VNode[];
    /** Custom rendering for progress bar indicator. @keywords slot, progress, bar */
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