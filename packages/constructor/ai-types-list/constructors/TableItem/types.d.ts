// md5:71e721636a77002a26d43b40182bbe1c true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TableItemComponents = {};
export type TableItemEmits = {};
export interface TableItemExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for the table item @keywords table, item, slots */
export interface TableItemSlots extends LabelSlots, DescriptionSlots {
    /** Slot for custom cell context */
    context?(): any;
}
/** CSS class names for the table item @keywords table, item, classes */
export type TableItemClasses = {
    /** Main class name of the table item */
    main: ConstrClass;
    label: string;
    description: string;
};