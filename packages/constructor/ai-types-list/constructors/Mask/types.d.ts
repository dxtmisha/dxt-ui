// md5:3b09582faf264d53e736c37c2839c081 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type MaskComponents = {};
/** Available mask component events. @keywords mask, emits, events */
export type MaskEmits = {
    /** Triggered on focus. */
    focus: [event: FocusEvent];
    /** Triggered on blur. */
    blur: [event: FocusEvent];
    /** Triggered on key down. */
    keydown: [event: KeyboardEvent];
    /** Triggered on key up. */
    keyup: [event: KeyboardEvent];
    /** Triggered before input. */
    beforeinput: [event: InputEvent];
    /** Triggered on input with validation item. */
    input: [event: InputEvent, value: FieldValidationItem];
    /** Triggered on simplified input. */
    inputLite: [value: FieldValidationItem];
    /** Triggered on change with validation item. */
    change: [event: InputEvent, value: FieldValidationItem];
    /** Triggered on simplified change. */
    changeLite: [value: FieldValidationItem];
    /** Triggered on paste. */
    paste: [event: ClipboardEvent];
    /** Triggered on reset. */
    reset: [event: Event];
};
/** Exposed mask component methods and properties. @keywords mask, expose, api */
export interface MaskExpose extends ConstrExpose<HTMLInputElement, object> {
    /** Returns the raw unformatted value. @keywords mask, value, raw, basic */
    getValueBasic(): string;
    /** Returns the current formatted value. @keywords mask, value, formatted */
    getValue(): string;
    /** Sets a new value. @keywords mask, setValue, update */
    setValue(value: string): boolean;
    /** Clears the current value. @keywords mask, clear, reset */
    clear(): boolean;
}
export interface MaskSlots {
}
export type MaskClasses = {
    main: ConstrClass;
    input: string;
    character: string;
    characterItem: string;
};