// md5:d353564438a907b3c6c4898101f43eec true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ClockDialComponents = {};
/** Available clock dial events @keywords clock, dial, emits, events */
export type ClockDialEmits = ModelEmits<number> & {
    /** Selection change input event @keywords input, select, change */
    input: [
        event: ClockDialEventItem,
        value: number
    ];
    /** Simplified selection change input event @keywords input, lite, value */
    inputLite: [
        value: number
    ];
    /** Interaction end change event @keywords change, commit, complete */
    change: [
        event: ClockDialEventItem,
        value: number
    ];
    /** Simplified interaction end change event @keywords change, lite, value */
    changeLite: [
        value: number
    ];
};
/** Exposed clock dial API @keywords clock, dial, expose, api */
export interface ClockDialExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Gets current selected value @keywords get, value, selected */
    getValue(): number | undefined;
    /** Sets current value @keywords set, value, update */
    setValue(value?: number): void;
    /** Selects mark item by client coordinates @keywords select, coordinates, point */
    selectByCoordinates(clientX: number, clientY: number): ClockDialMarkItem | null;
}
/** Available clock dial slots @keywords clock, dial, slots */
export interface ClockDialSlots {
    /** Default center dial slot @keywords slot, default, center */
    default?(props: any): any;
    /** Custom clock mark item slot @keywords slot, item, mark */
    item?(props: ClockDialMarkSlot): any;
}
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