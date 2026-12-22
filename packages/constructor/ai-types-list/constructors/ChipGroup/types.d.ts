// md5:cb82a25c4d51205cc58c354e60ec9f92 true
import type { ConstrClass, ListSelectedList, ConstrExpose } from '@dxtmisha/functional';
/** Components required for ChipGroup operation. @keywords chipGroup components include */
export type ChipGroupComponents = ChipComponentInclude;
/** Available ChipGroup events. @keywords chipGroup emits events click model selected */
export type ChipGroupEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
/** Exposed public API of ChipGroup. @keywords chipGroup expose api */
export interface ChipGroupExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Available ChipGroup slots. @keywords chipGroup slots default */
export interface ChipGroupSlots {
    /** Slot for rendering a custom list of chips. @keywords chipGroup slot chips custom */
    default?(props?: Record<string, unknown>): any;
}
/** Subclass class names of ChipGroup. @keywords chipGroup classes main item */
export type ChipGroupClasses = {
    /** Root element class. @keywords root class main */
    main: ConstrClass;
    /** Chip item class. @keywords item class chip */
    item: string;
};