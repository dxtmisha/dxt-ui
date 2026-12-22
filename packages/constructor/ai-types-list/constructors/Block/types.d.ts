// md5:ae4860d132aee1b61bee20c6f94747c1 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type BlockComponents = HeaderComponentInclude;
export type BlockEmits = {};
export interface BlockExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Slots for the block component. @keywords block slots headline default */
export interface BlockSlots extends HeaderSlotsInclude, DescriptionSlots {
    /** Headline slot. @keywords headline slot */
    headline?(props?: Record<string, unknown>): any;
    /** Default slot. @keywords default slot */
    default?(props?: Record<string, unknown>): any;
}
/** CSS class names for block elements. @keywords block classes main headline header description body */
export type BlockClasses = {
    /** Root element class. @keywords main root class */
    main: ConstrClass;
    /** Headline element class. @keywords headline class */
    headline: string;
    /** Header element class. @keywords header class */
    header: string;
    /** Description element class. @keywords description class */
    description: string;
    /** Body element class. @keywords body class */
    body: string;
};