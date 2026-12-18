// md5:62b606c83e1f4d630431fdf55b020ef8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type CollageBarComponents = ButtonComponentInclude;
export type CollageBarEmits = EventClickEmits;
export interface CollageBarExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {}
/** Available slots for the collage bar @keywords slots */
export interface CollageBarSlots extends LabelSlots, DescriptionSlots {
    /** Slot for the body */
    body?(props: any): any;
    /** Slot for the trailing element */
    trailing?(props: any): any;
}
/** CSS classes for collage bar elements @keywords classes */
export type CollageBarClasses = {
    /** Root element class */
    main: ConstrClass;
    context: string;
    label: string;
    description: string;
    button: string;
};