// md5:802fffc953ac132c01165b7360222c80 true
import type { VNode } from 'vue';
import type { ConstrClass, ListSelectedList, ConstrExpose } from '@dxtmisha/functional';
export type CollageComponents = CollageItemComponentInclude;
export type CollageEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
export interface CollageExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {
    /** Recalculates and updates the collage layout @keywords update, recalculate, layout, refresh */
    update(): void;
}
export interface CollageSlots {
    /** Default slot for custom content @keywords default, slot, content */
    default?(props?: Record<string, unknown>): VNode[];
}
export type CollageClasses = {
    /** Main root element class */
    main: ConstrClass;
    body: string;
    item: string;
};