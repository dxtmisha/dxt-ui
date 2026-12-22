// md5:ae55ff7fd2c051037e7782e98d6c4bb8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for mask functionality. @keywords mask components connection */
export type MaskComponents = {};
/** Events emitted by the mask input. @keywords mask events emits */
export type MaskEmits = {
    /** Fires on focus. @keywords focus event */
    focus: [event: FocusEvent];
    /** Fires on blur. @keywords blur event */
    blur: [event: FocusEvent];
    /** Fires on key down. @keywords keydown event */
    keydown: [event: KeyboardEvent];
    /** Fires on key up. @keywords keyup event */
    keyup: [event: KeyboardEvent];
    /** Fires before input. @keywords beforeinput event */
    beforeinput: [event: InputEvent];
    /** Fires on input with validation value. @keywords input event validation */
    input: [event: InputEvent, value: FieldValidationItem];
    /** Fires on simplified input with validation value. @keywords input lite validation */
    inputLite: [value: FieldValidationItem];
    /** Fires on change with validation value. @keywords change event validation */
    change: [event: InputEvent, value: FieldValidationItem];
    /** Fires on simplified change with validation value. @keywords change lite validation */
    changeLite: [value: FieldValidationItem];
    /** Fires on paste. @keywords paste event */
    paste: [event: ClipboardEvent];
    /** Fires on reset. @keywords reset event */
    reset: [event: Event];
};
/** Public API exposed by the mask component. @keywords mask expose api */
export interface MaskExpose extends ConstrExpose<HTMLInputElement, object> {
    /** Returns the raw unformatted value. @keywords raw unformatted value basic */
    getValueBasic(): string;
    /** Returns the current formatted value. @keywords formatted value current */
    getValue(): string;
    /** Sets a new value. @keywords set value update */
    setValue(value: string): boolean;
    /** Clears the current value. @keywords clear reset value */
    clear(): boolean;
    /** Moves keyboard focus to the mask input. @keywords focus input keyboard */
    toFocus(): void;
}
/** Available slots for the mask component. @keywords mask slots */
export interface MaskSlots {
}
/** CSS class map for mask component parts. @keywords mask classes css */
export type MaskClasses = {
    /** Root element class. @keywords main root */
    main: ConstrClass;
    /** Input element class. @keywords input field */
    input: string;
    /** Character wrapper class. @keywords character wrapper */
    character: string;
    /** Individual character class. @keywords character item */
    characterItem: string;
};