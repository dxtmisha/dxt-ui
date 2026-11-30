// md5:1a9e54219e4c488bc40261311f09eabb true
import type { ConstrClass } from '@dxtmisha/functional';

export type SelectableAreaComponents = {};

/** Events emitted by the selectable area component @keywords events, emits, select */
export type SelectableAreaEmits = ModelEmitsSelected<string[]> & {
    /** Triggered when items are selected @keywords event, selected */
    selected: [parameters: SelectableAreaEventParameters];
};

export interface SelectableAreaExpose {
    /** Resets the selection state @keywords reset, clear, selection */
    reset: () => void;
    /** Programmatically sets the selected item keys @keywords select, setSelected */
    setSelected: (value: string | readonly string[]) => void;
}

export interface SelectableAreaSlots {
    /** Default slot for selectable children @keywords slot, default, children */
    default?(props: SelectableAreaControl): any;
}

export type SelectableAreaClasses = {
    main: ConstrClass;
    item: string;
    square: string;
};