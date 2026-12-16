// md5:6e89109e5139520d46e2e6b75beb1f88 true
import type { ConstrClass } from '@dxtmisha/functional';
export type InputCodeComponents = InputCodeItemComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude;
export type InputCodeEmits = ModelEmits & {
    /** Event triggered on value change @keywords input, change, value */
    input: [value: string];
};
export interface InputCodeExpose {
    /** Returns the current input value @keywords getValue, value, read */
    getValue(): string;
    /** Sets a new input value @keywords set, value, update */
    set(value: string | number): void;
    /** Resets the input value @keywords reset, clear */
    reset(): void;
    /** Sets focus to the input @keywords focus, active */
    focus(): void;
}
export interface InputCodeSlots extends FieldLabelSlotsInclude {}
export type InputCodeClasses = {
    main: ConstrClass;
    context: string;
};