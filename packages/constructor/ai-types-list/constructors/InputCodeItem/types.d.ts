// md5:b79cc370d5612e4392cffdcfd7f1e7eb true
import type { ConstrClass } from '@dxtmisha/functional';
export type InputCodeItemComponents = {};
/** Emitted events for the input code item @keywords events, emits, input-code */
export type InputCodeItemEmits = {
    /** Triggered on focus @keywords focus */
    focus: [
        index: InputCodeItemPropsBasic['index']
    ];
    /** Triggered on value input @keywords input */
    input: [
        index: InputCodeItemPropsBasic['index'],
        value: string
    ];
    /** Triggered on paste @keywords paste */
    paste: [
        index: InputCodeItemPropsBasic['index'],
        value: string
    ];
    /** Triggered on Backspace key press @keywords backspace */
    backspace: [
        index: InputCodeItemPropsBasic['index']
    ];
};
/** Exposed properties and methods for the input code item @keywords expose, api, input-code */
export interface InputCodeItemExpose {
    /** Item index */
    index: InputCodeItemPropsBasic['index'];
    /** Returns the current cell value @keywords getValue, value */
    getValue(): string;
    /** Sets the item value @keywords set, value */
    set(value: string): void;
    /** Sets the tabindex attribute @keywords setTabindex, tabindex */
    setTabindex(value: number | string | undefined): void;
    /** Resets the item value @keywords reset, clear */
    reset(): void;
    /** Focuses the input element @keywords focusInput, focus */
    focusInput(): void;
}
export interface InputCodeItemSlots {
}
/** CSS classes for the input code item @keywords classes, styles */
export type InputCodeItemClasses = {
    main: ConstrClass;
    input: string;
    sub: string;
};