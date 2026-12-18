// md5:6a0f01b8949c12351b6f4a788953dba5 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ButtonGroupComponents = ButtonComponentInclude;
export type ButtonGroupEmits = EventClickEmits;
export interface ButtonGroupExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available button group slots @keywords slots, button group */
export interface ButtonGroupSlots {
    /** Default slot for custom button elements */
    default?(props?: Record<string, unknown>): VNode[];
}
/** CSS class definitions for button group elements @keywords classes, styles */
export type ButtonGroupClasses = {
    /** Root element class */
    main: ConstrClass;
    item: string;
};