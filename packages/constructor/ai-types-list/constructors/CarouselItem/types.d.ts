// md5:02af81cee9c20d6146c4ba42b234269d true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';

export type CarouselItemComponents = ImageComponentInclude;

export type CarouselItemEmits = ImageEmitsInclude & EventClickEmits;

export interface CarouselItemExpose extends EventClickExpose {
    /** Checks if the slide is currently selected @keywords carousel, slide, selected */
    isSelected(): boolean;
    /** Returns the current slide identifier or index @keywords carousel, slide, get */
    getSlide(): number | string | undefined;
}

export interface CarouselItemSlots {
    /** Default slot for rendering slide content @keywords carousel, item, slot */
    default?(props: CarouselItemSlotDefault): VNode[];
}

export type CarouselItemClasses = {
    main: ConstrClass;
    body: string;
    image: string;
};