// md5:aacab7bac73a2a980afb45f75a451232 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SelectableAreaComponents = {};
/** Available events for selection area. @keywords selectable area emits events selected */
export type SelectableAreaEmits = ModelEmitsSelected<string[]> & {
    /** Triggered when items are selected. @keywords selectable area selected event */
    selected: [
        parameters: SelectableAreaEventParameters
    ];
};
/** Public API for selection area. @keywords selectable area expose reset setSelected */
export interface SelectableAreaExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Resets the selection. @keywords selectable area reset clear */
    reset: () => void;
    /** Selects items programmatically. @keywords selectable area setSelected select */
    setSelected: (value: string | readonly string[]) => void;
}
/** Slots for selection area. @keywords selectable area slots default */
export interface SelectableAreaSlots {
    /** Default slot containing selectable children. @keywords selectable area default slot */
    default?(props: SelectableAreaControl): any;
}
export type SelectableAreaClasses = {
    main: ConstrClass;
    item: string;
    square: string;
};