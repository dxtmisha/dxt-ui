// md5:2ec01d65175be0a8f8c0b8f85fa3331a true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type DraggableWrapperComponents = {};
/** Emitted events for drag-and-drop and sorting completion @keywords events, emit, drag, drop, sort */
export type DraggableWrapperEmits = {
    /** Emitted when dragging completes on a drop target element */
    drop: [parameters: DraggableWrapperEventParameters];
    /** Emitted when dragging completes on a sorting position */
    position: [parameters: DraggableWrapperEventParameters];
};
/** Exposed component properties and array reordering utility @keywords expose, reorder */
export interface DraggableWrapperExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Calculates a reordered array after a drop event @keywords reorder, sort, drop, array */
    toNewPosition<T extends {
        value?: unknown;
    }>(values: readonly T[], parameters: DraggableWrapperEventParameters): T[];
}
export interface DraggableWrapperSlots {
    /** Default slot receiving draggable wrapper controls @keywords slot, default, control */
    default?(props: DraggableWrapperControl): any;
}
export type DraggableWrapperClasses = {
    main: ConstrClass;
    item: string;
    square: string;
};