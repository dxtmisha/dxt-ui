// md5:1688e96c56270d9a4577c573d35d8ec1 true
import type { VNode } from 'vue';
import type { ConstrClass, ListSelectedList, ConstrExpose } from '@dxtmisha/functional';
export type ChipGroupComponents = ChipComponentInclude;
export type ChipGroupEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
export interface ChipGroupExpose extends ConstrExpose<HTMLDivElement, object> {}
export interface ChipGroupSlots {
    /** Custom chip list slot */
    default?(props?: Record<string, unknown>): VNode[];
}
export type ChipGroupClasses = {
    /** Root element class */
    main: ConstrClass;
    item: string;
};