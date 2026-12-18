// md5:5d3b407fd441a86ecd53f48c6171c9c1 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ListGroupComponents = MotionTransformComponentInclude;
export type ListGroupEmits = {};
/** Exposed API for the list group component @keywords expose, listGroup */
export interface ListGroupExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Checks whether the group is currently open @keywords open, state, expanded */
    getOpen(): boolean;
}
/** Available slots for the list group component @keywords slots, listGroup */
export interface ListGroupSlots {
    /** Slot for the group header @keywords slot, header, head */
    head?(props: ListGroupSlotsPropsInclude): any;
    /** Slot for the group list content @keywords slot, list, content */
    list?(props: any): any;
}
export type ListGroupClasses = {
    main: ConstrClass;
    head: string;
    list: string;
};