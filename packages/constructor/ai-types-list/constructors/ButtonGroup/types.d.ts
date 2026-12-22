// md5:b1bf86efcd55310c698ab341c482d692 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ButtonGroupComponents = ButtonComponentInclude;
export type ButtonGroupEmits = EventClickEmits;
export interface ButtonGroupExpose extends ConstrExpose<HTMLDivElement, object> {
}
export interface ButtonGroupSlots {
    /** Default slot for custom button elements @keywords slot default custom buttons */
    default?(props?: Record<string, unknown>): any;
}
export type ButtonGroupClasses = {
    /** Root element class @keywords root element class */
    main: ConstrClass;
    item: string;
};