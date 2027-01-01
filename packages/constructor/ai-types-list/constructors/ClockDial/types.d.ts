// md5:f1977a028a58b7b94e2df4117627a098 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ClockDialComponents = {};
/** Available events emitted by the clock dial component. @keywords clock dial events input change pick */
export type ClockDialEmits = ModelEmits<number> & {
    /** Fires on selection input change. @keywords input event select */
    input: [event: ClockDialEventItem, value: number];
    /** Lightweight input event containing only the value. @keywords input lite value */
    inputLite: [value: number];
    /** Fires when the selection interaction ends. @keywords change event select */
    change: [event: ClockDialEventItem, value: number];
    /** Lightweight change event containing only the value. @keywords change lite value */
    changeLite: [value: number];
    /** Fires when selection is completed by pointer release, mark click, Enter or Space. @keywords pick select commit */
    pick: [event: ClockDialEventItem, value: number];
    /** Lightweight pick event containing only the value. @keywords pick lite value */
    pickLite: [value: number];
};
/** Exposed properties and methods of the clock dial component. @keywords clock dial expose api */
export interface ClockDialExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Gets the currently selected value. @keywords get value selected */
    getValue(): number | undefined;
    /** Sets a new selected value. @keywords set value selected */
    setValue(value?: number): void;
    /** Selects a mark item by client coordinates. @keywords select coordinates pointer mark */
    selectByCoordinates(clientX: number, clientY: number): ClockDialMarkItem | null;
}
/** Available slots for the clock dial component. @keywords clock dial slots */
export interface ClockDialSlots {
    /** Default center dial slot. @keywords default slot center dial */
    default?(props: any): any;
    /** Custom clock item slot. @keywords item slot custom */
    item?(props: ClockDialMarkSlot): any;
}
/** Available CSS class names for the clock dial component. @keywords clock dial classes css */
export type ClockDialClasses = {
    main: ConstrClass;
    list: string;
    value: string;
    name: string;
    info: string;
    arrow: string;
    arrowHour: string;
    arrowMinute: string;
    arrowSecond: string;
    arrowSelect: string;
    point: string;
    dial: string;
    censor: string;
};