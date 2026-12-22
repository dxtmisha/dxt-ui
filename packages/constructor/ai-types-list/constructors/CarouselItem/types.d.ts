// md5:821235e467bd94ddfa702c950ba80d10 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component includes required for carousel item work. @keywords carousel item components includes */
export type CarouselItemComponents = ImageComponentInclude;
/** Available events emitted by carousel item. @keywords carousel item emits events click */
export type CarouselItemEmits = ImageEmitsInclude & EventClickEmits;
/** Exposed public API of carousel item. @keywords carousel item expose selected slide */
export interface CarouselItemExpose extends EventClickExpose, ConstrExpose<HTMLDivElement, object> {
    /** Checks if the slide is currently selected. @keywords carousel item selected active */
    isSelected(): boolean;
    /** Returns the current slide identifier or index. @keywords carousel item slide get current */
    getSlide(): number | string | undefined;
}
/** Available slots of carousel item. @keywords carousel item slots default */
export interface CarouselItemSlots {
    /** Default slot for slide content. @keywords carousel item default slot content */
    default?(props: CarouselItemSlotDefault): any;
}
/** Subclass class names of carousel item. @keywords carousel item classes main body image */
export type CarouselItemClasses = {
    /** Root element class. @keywords carousel item root main class */
    main: ConstrClass;
    /** Body element class. @keywords carousel item body class */
    body: string;
    /** Image element class. @keywords carousel item image class */
    image: string;
};