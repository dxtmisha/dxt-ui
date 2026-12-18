// md5:58c0b0364d9d2ef317061845708a2e3e true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type FieldMessageComponents = FieldCounterComponentInclude;
export type FieldMessageEmits = {};
export interface FieldMessageExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface FieldMessageSlots {
    /** Slot for helper message @keywords slot helper */
    helper?(props: FieldMessageSlot): any;
    /** Slot for warning message @keywords slot warning */
    warning?(props: FieldMessageSlot): any;
    /** Slot for validation message @keywords slot validation error */
    validation?(props: FieldMessageSlot): any;
}
export type FieldMessageClasses = {
    main: ConstrClass;
    info: string;
    error: string;
    fieldCounter: string;
    warning: string;
};