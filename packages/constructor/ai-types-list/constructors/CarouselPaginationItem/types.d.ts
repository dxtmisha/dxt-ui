// md5:21392a3a24a0e8bd342cfeff235d876b true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CarouselPaginationItemComponents = {};
export type CarouselPaginationItemEmits = CarouselPaginationItemEmitsInclude;
/** Exposed properties and methods for carousel pagination item @keywords expose, carousel, pagination */
export interface CarouselPaginationItemExpose extends EventClickExpose, ConstrExpose<HTMLButtonElement, object> {
    /** Checks whether the item is currently selected @keywords selected, active */
    isSelected(): boolean;
}
/** Available slots for carousel pagination item @keywords slots, carousel, pagination */
export interface CarouselPaginationItemSlots {
    /** Default slot for custom pagination item content @keywords slot, default */
    default?(props: CarouselPaginationItemSlotDefault): VNode[];
}
export type CarouselPaginationItemClasses = {
    /** Root element classes */
    main: ConstrClass;
};