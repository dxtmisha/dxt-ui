// md5:6bbfaaa473ca6d9e0a4c1192bc7a6272 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required for InputCode to work. @keywords InputCode components include */
export type InputCodeComponents = InputCodeItemComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude;
/** Available events of InputCode. @keywords InputCode emits events input */
export type InputCodeEmits = ModelEmits & {
    /** Triggered on value change. @keywords input event change value */
    input: [value: string];
};
/** Public API of InputCode. @keywords InputCode expose API value focus reset */
export interface InputCodeExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the current value. @keywords get value */
    getValue(): string;
    /** Sets a new value. @keywords set value */
    set(value: string | number): void;
    /** Resets the value. @keywords reset value clear */
    reset(): void;
    /** Sets focus to the component. @keywords focus */
    toFocus(): void;
}
/** Available slots of InputCode. @keywords InputCode slots */
export interface InputCodeSlots extends FieldLabelSlotsInclude {}
/** Subclass class names of InputCode. @keywords InputCode classes */
export type InputCodeClasses = {
    /** Main class name. @keywords main class */
    main: ConstrClass;
    context: string;
};