// md5:5f6ccb39f1ea9a98eda8ae74ec92bcdb true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Available component connections. @keywords clock input components connections */
export type ClockInputComponents = ClockPeriodComponentInclude;
/** Available events. @keywords clock input emits events */
export type ClockInputEmits = ModelEmits<string> & ClockInputEmitsInclude;
/** Exposed properties and methods of the clock input, including value, parts, validation, reset and focus control. @keywords clock input expose api methods */
export interface ClockInputExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns the value when the hour is chosen. @keywords clock input value hour get */
    getValue(): string | undefined;
    /** Returns the chosen units. @keywords clock input parts units get */
    getParts(): Partial<TimePickerParts>;
    /** Checks that the typed text is correct. @keywords clock input valid text check */
    isValid(): boolean;
    /** Drops the typed text and restores the model value. @keywords clock input reset restore */
    reset(): void;
    /** Focuses a unit, the edited one by default. @keywords clock input focus unit */
    focus(view?: TimePickerView): void;
}
/** Available slots. @keywords clock input slots */
export interface ClockInputSlots {
}
/** Subclass names for the clock input elements. @keywords clock input classes subclasses */
export type ClockInputClasses = {
    main: ConstrClass;
    field: string;
    segment: string;
    caption: string;
    separator: string;
};