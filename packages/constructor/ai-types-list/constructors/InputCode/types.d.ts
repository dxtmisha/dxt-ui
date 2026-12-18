// md5:98c6b08734d455102212b8e2c9f1a3e5 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type InputCodeComponents = InputCodeItemComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude;
export type InputCodeEmits = ModelEmits & {
    /** Emitted when the input code value changes @keywords input change value */
    input: [value: string];
};
/** Exposed methods and DOM references for InputCode @keywords expose methods ref */
export interface InputCodeExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current input code value @keywords getValue read */
    getValue(): string;
    /** Sets a new input code value @keywords set update value */
    set(value: string | number): void;
    /** Resets the input code value @keywords reset clear */
    reset(): void;
    /** Sets focus on the input code element @keywords focus */
    focus(): void;
}
export interface InputCodeSlots extends FieldLabelSlotsInclude {}
export type InputCodeClasses = {
    main: ConstrClass;
    context: string;
};