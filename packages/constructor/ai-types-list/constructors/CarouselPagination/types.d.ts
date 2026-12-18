// md5:778a099dc871227de015d559bbba394f true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CarouselPaginationComponents = CarouselPaginationItemComponentInclude;
/** Available carousel pagination events @keywords carousel, pagination, emits, events */
export type CarouselPaginationEmits = CarouselPaginationItemEmitsInclude & ModelEmitsSelected<number> & {
    /** Slide change event @keywords change, slide */
    change: [selected: number];
};
/** Exposed API for carousel pagination @keywords carousel, pagination, expose, api */
export interface CarouselPaginationExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current active slide index @keywords getSelected, active, slide */
    getSelected(): number;
    /** Returns the total number of items @keywords getCount, total, count */
    getCount(): number;
    /** Sets the active slide index @keywords set, active, slide */
    set(selected: number): void;
    /** Advances to the next slide @keywords next, slide */
    next(): void;
    /** Moves to the previous slide @keywords previous, slide */
    previous(): void;
}
/** Available slots for carousel pagination @keywords carousel, pagination, slots */
export interface CarouselPaginationSlots {
    /** Custom content inside each CarouselPaginationItem @keywords item, slot */
    item?(props: CarouselPaginationItemSlotDefault): VNode[];
    /** Custom rendering for fraction indicator @keywords fraction, slot */
    fraction?(props: {
        binds: CarouselPaginationFractionBinds;
        active: number;
        total: number;
        text: string;
    }): VNode[];
    /** Custom rendering for progress bar @keywords progress, slot */
    progress?(props: {
        binds: CarouselPaginationProgressBinds;
        active: number;
        total: number;
        percent: number;
    }): VNode[];
}
export type CarouselPaginationClasses = {
    /** Root element class */
    main: ConstrClass;
    item: string;
    fraction: string;
    progress: string;
    progressBar: string;
};