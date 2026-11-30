// md5:46dd4999c6c18945573740630c4d233d true
import type { ConstrClass, NumberOrStringOrBoolean } from '@dxtmisha/functional';

/** Components required for menu operation. @keywords menu, components, include */
export type MenuComponents = ListComponentInclude & BarsComponentInclude & WindowComponentInclude;

/** Available menu events. @keywords menu, emits, events */
export type MenuEmits = BarsEmitsInclude & EventClickEmits & WindowEmitsInclude & ModelEmitsSelected & {
    /** Event emitted when the value is updated. @keywords update, value */
    updateValue: [
        value?: NumberOrStringOrBoolean
    ];
    /** Event emitted on slot click. @keywords click, slot */
    clickSlot: [
        value?: string
    ];
};

/** Exposed methods and properties for menu component. @keywords menu, expose, api */
export interface MenuExpose extends WindowExposeInclude, ListExpose {
    /** Checks whether data is currently loading. @keywords loading, status, state */
    loading(): boolean;
    /** Switches to the previous item. @keywords previous, navigate, item */
    previous(): NumberOrStringOrBoolean | undefined;
    /** Switches to the next item. @keywords next, navigate, item */
    next(): NumberOrStringOrBoolean | undefined;
}

/** Available menu slots. @keywords menu, slots */
export type MenuSlots = ListSlots & MenuSlotInclude & {
    /** Control slot for window management. @keywords control, slot, window */
    control?(props: MenuControlItem): any;
};

/** Menu subclass style mappings. @keywords menu, classes, styles */
export type MenuClasses = {
    main: ConstrClass;
    bars: string;
    list: string;
};