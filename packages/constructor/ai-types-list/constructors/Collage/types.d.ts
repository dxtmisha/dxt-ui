// md5:7e6c6ea5300237b94e8fa9f58df69b8c true
import type { ConstrClass, ListSelectedList, ConstrExpose } from '@dxtmisha/functional';
export type CollageComponents = CollageItemComponentInclude;
export type CollageEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
export interface CollageExpose extends EventClickExpose, ConstrExpose<HTMLElement, object> {
    /** Recalculates and updates the layout @keywords update layout recalculate refresh */
    update(): void;
}
export interface CollageSlots {
    /** Default slot for custom content @keywords slot default content */
    default?(props?: Record<string, unknown>): any;
}
export type CollageClasses = {
    main: ConstrClass;
    body: string;
    item: string;
};