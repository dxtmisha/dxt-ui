// md5:b37a018d8bcc86f21e832ffd756fa559 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component dependencies descriptor. @keywords input code item components dependencies */
export type InputCodeItemComponents = {};
/** Available events of the code input item. @keywords input code item events emits focus input paste backspace */
export type InputCodeItemEmits = {
    focus: [index: InputCodeItemPropsBasic['index']];
    input: [index: InputCodeItemPropsBasic['index'], value: string];
    paste: [index: InputCodeItemPropsBasic['index'], value: string];
    backspace: [index: InputCodeItemPropsBasic['index']];
};
/** Public API of the code input item. @keywords input code item expose api value index focus */
export interface InputCodeItemExpose extends ConstrExpose<HTMLDivElement, object> {
    index: InputCodeItemPropsBasic['index'];
    /** Returns the current cell value. @keywords input code item get value */
    getValue(): string;
    /** Sets the cell value. @keywords input code item set value */
    set(value: string): void;
    /** Sets the element tabindex. @keywords input code item tabindex */
    setTabindex(value: number | string | undefined): void;
    /** Resets the cell value. @keywords input code item reset */
    reset(): void;
    /** Focuses the input element. @keywords input code item focus */
    toFocus(): void;
}
/** Available slots of the code input item. @keywords input code item slots */
export interface InputCodeItemSlots {
}
/** Available CSS classes of the code input item. @keywords input code item classes css */
export type InputCodeItemClasses = {
    main: ConstrClass;
    input: string;
    sub: string;
};