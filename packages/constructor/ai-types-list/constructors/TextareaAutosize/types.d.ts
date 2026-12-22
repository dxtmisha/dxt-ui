// md5:6198c64493a75826c6518e5a13ff1823 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type TextareaAutosizeComponents = {};
export type TextareaAutosizeEmits = {
    input: [event: InputEvent];
};
/** Exposed textarea autosize API. @keywords textarea autosize expose api */
export interface TextareaAutosizeExpose extends ConstrExpose<HTMLTextAreaElement, object> {
    /** Get current value. @keywords value get */
    getValue(): string;
    /** Focus textarea. @keywords focus */
    toFocus(): void;
}
export interface TextareaAutosizeSlots {}
export type TextareaAutosizeClasses = {
    main: ConstrClass;
    clone: string;
};