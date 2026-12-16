// md5:d6e05f207c2fc0cb030cee883d67d695 true
import type { VNode } from 'vue';
import type { ConstrClass } from '@dxtmisha/functional';
export type SelectableAreaComponents = {};
/** Available events for the selectable area @keywords emits, events, selection */
export type SelectableAreaEmits = ModelEmitsSelected<string[]> & {
    /** Triggered when items are selected @keywords selected, event */
    selected: [
        parameters: SelectableAreaEventParameters
    ];
};
/** Exposed methods for the selectable area @keywords expose, methods, selection */
export interface SelectableAreaExpose {
    /** Resets the current selection @keywords reset, clear */
    reset: () => void;
    /** Programmatically selects items @keywords setSelected, select */
    setSelected: (value: string | readonly string[]) => void;
}
/** Available slots for the selectable area @keywords slots */
export interface SelectableAreaSlots {
    /** Default slot containing selectable children @keywords default, slot */
    default?(props: SelectableAreaControl): VNode[];
}
/** CSS class definitions for the selectable area @keywords classes, css, styles */
export type SelectableAreaClasses = {
    main: ConstrClass;
    item: string;
    square: string;
};