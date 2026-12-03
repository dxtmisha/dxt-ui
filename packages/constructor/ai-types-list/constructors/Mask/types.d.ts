// md5:3b8b0d717dc6d6ffe021a68f9a748e82 true
import type { ConstrClass } from '@dxtmisha/functional';
export type MaskComponents = {};
/** Available mask component events @keywords mask, events, emits */
export type MaskEmits = {
    /** Event triggered on focus */
    focus: [event: FocusEvent];
    /** Event triggered on blur */
    blur: [event: FocusEvent];
    /** Event triggered on key down */
    keydown: [event: KeyboardEvent];
    /** Event triggered on key up */
    keyup: [event: KeyboardEvent];
    /** Event triggered before input */
    beforeinput: [event: InputEvent];
    /** Event triggered on input */
    input: [event: InputEvent, value: FieldValidationItem];
    /** Event triggered on simplified input */
    inputLite: [value: FieldValidationItem];
    /** Event triggered on change */
    change: [event: InputEvent, value: FieldValidationItem];
    /** Event triggered on simplified change */
    changeLite: [value: FieldValidationItem];
    /** Event triggered on paste */
    paste: [event: ClipboardEvent];
    /** Event triggered on reset */
    reset: [event: Event];
};
/** Exposed mask component methods @keywords mask, expose, api */
export interface MaskExpose {
    /** Returns raw unformatted value @keywords mask, value, raw */
    getValueBasic(): string;
    /** Returns current formatted value @keywords mask, value, formatted */
    getValue(): string;
    /** Sets new value @keywords mask, value, set */
    setValue(value: string): boolean;
    /** Clears current value @keywords mask, clear, reset */
    clear(): boolean;
}
export interface MaskSlots {
}
/** Mask component CSS class names @keywords mask, classes, styles */
export type MaskClasses = {
    /** Root element class */
    main: ConstrClass;
    input: string;
    character: string;
    characterItem: string;
};