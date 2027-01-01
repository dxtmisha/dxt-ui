// md5:64d3d4b8c283b27d19660e11c1d9fae2 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for this item to work. @keywords socialItem components include icon */
export type SocialItemComponents = IconComponentInclude;
/** Available events of the item. @keywords socialItem emits events */
export type SocialItemEmits = {};
/** Exposed public API of the item (anchor or span root). @keywords socialItem expose api anchor span */
export interface SocialItemExpose extends ConstrExpose<HTMLAnchorElement | HTMLSpanElement, object> {
}
/** Available slots of the item. @keywords socialItem slots default */
export interface SocialItemSlots {
    /** Default slot content. @keywords socialItem slot default content */
    default?(props?: Record<string, unknown>): any;
}
/** Class names controlling the item's visual parts. @keywords socialItem classes main icon label name */
export type SocialItemClasses = {
    /** Root element classes. @keywords socialItem classes root main */
    main: ConstrClass;
    icon: string;
    label: string;
    name: string;
};