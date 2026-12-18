// md5:2a2341c867138769b51dd104411a4ec9 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TextareaAutosizeComponents = {};
export type TextareaAutosizeEmits = {
    /** Triggered on input */
    input: [event: InputEvent];
};
export interface TextareaAutosizeExpose extends ConstrExpose<HTMLTextAreaElement, object> {
    /** Returns the current textarea value @keywords value, getValue, text */
    getValue(): string;
}
export interface TextareaAutosizeSlots {}
export type TextareaAutosizeClasses = {
    /** Root element class */
    main: ConstrClass;
    clone: string;
};