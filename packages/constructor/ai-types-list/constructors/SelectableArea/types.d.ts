// md5:be23da463b3687025d2660d068a1da95 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SelectableAreaComponents = {};
/** Available events for SelectableArea @keywords emits, events, selection */
export type SelectableAreaEmits = ModelEmitsSelected<string[]> & {
    /** Emitted when items are selected @keywords selected, selection */
    selected: [parameters: SelectableAreaEventParameters];
};
/** Exposed API for SelectableArea @keywords expose, methods, selection */
export interface SelectableAreaExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Resets the current selection @keywords reset, clear */
    reset: () => void;
    /** Selects items programmatically @keywords select, setSelected */
    setSelected: (value: string | readonly string[]) => void;
}
/** Available slots for SelectableArea @keywords slots */
export interface SelectableAreaSlots {
    /** Default slot containing selectable child elements @keywords default, slot, children */
    default?(props: SelectableAreaControl): VNode[];
}
export type SelectableAreaClasses = {
    main: ConstrClass;
    item: string;
    square: string;
};