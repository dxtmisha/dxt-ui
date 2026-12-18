// md5:48f50e461626a542836fe6928a55fbdf true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type InputCodeItemComponents = {};
/** Events emitted by the input code item. @keywords emits, events */
export type InputCodeItemEmits = {
    /** Triggered on focus. @keywords focus */
    focus: [
        index: InputCodeItemPropsBasic['index']
    ];
    /** Triggered on input. @keywords input */
    input: [
        index: InputCodeItemPropsBasic['index'],
        value: string
    ];
    /** Triggered on paste. @keywords paste */
    paste: [
        index: InputCodeItemPropsBasic['index'],
        value: string
    ];
    /** Triggered on Backspace key press. @keywords backspace */
    backspace: [
        index: InputCodeItemPropsBasic['index']
    ];
};
/** Exposed properties and methods of the input code item. @keywords expose, api */
export interface InputCodeItemExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Item index. */
    index: InputCodeItemPropsBasic['index'];
    /** Gets the current cell value. @keywords getValue, value */
    getValue(): string;
    /** Sets the item value. @keywords set, value */
    set(value: string): void;
    /** Sets the tabindex attribute. @keywords setTabindex, tabindex */
    setTabindex(value: number | string | undefined): void;
    /** Resets the item value. @keywords reset, clear */
    reset(): void;
    /** Focuses the input element. @keywords focusInput, focus */
    focusInput(): void;
}
export interface InputCodeItemSlots {
}
/** CSS class names for the input code item. @keywords classes, styles */
export type InputCodeItemClasses = {
    /** Main class. */
    main: ConstrClass;
    input: string;
    sub: string;
};