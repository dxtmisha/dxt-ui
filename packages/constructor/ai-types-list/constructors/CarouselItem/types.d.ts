// md5:99d7c9cc8d5f6e7424b41e6d3f8d82e7 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CarouselItemComponents = ImageComponentInclude;
export type CarouselItemEmits = ImageEmitsInclude & EventClickEmits;
/** Exposed properties and methods for the carousel item @keywords expose, carousel, slide */
export interface CarouselItemExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {
    /** Checks if the slide is currently selected @keywords selected, active, slide */
    isSelected(): boolean;
    /** Returns the current slide identifier @keywords slide, index, get */
    getSlide(): number | string | undefined;
}
export interface CarouselItemSlots {
    /** Default slot for slide content @keywords slot, default, content */
    default?(props: CarouselItemSlotDefault): VNode[];
}
export type CarouselItemClasses = {
    main: ConstrClass;
    body: string;
    image: string;
};