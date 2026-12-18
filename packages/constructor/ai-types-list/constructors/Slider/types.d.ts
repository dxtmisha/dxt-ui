// md5:0000446489a8c5f4011fbdbde382c1c0 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SliderComponents = RippleComponentInclude;
/** Slider component emitted events @keywords slider, emits, events, input, change */
export type SliderEmits = ModelEmits<SliderValueType> & {
    /** Emitted on slider value input */
    input: [detail: SliderEventDetail];
    /** Emitted on slider value input with raw value */
    inputLite: [value: SliderValueType];
    /** Emitted on slider value commit */
    change: [detail: SliderEventDetail];
    /** Emitted on slider value commit with raw value */
    changeLite: [value: SliderValueType];
};
/** Exposed slider component API @keywords slider, expose, methods, value */
export interface SliderExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Gets current slider value @keywords getValue, slider */
    getValue: () => SliderValueType | undefined;
    /** Sets slider value programmatically @keywords setValue, slider */
    setValue: (value: SliderValueType) => void;
    /** Increases current value by step @keywords increase, step, slider */
    increase: () => void;
    /** Decreases current value by step @keywords decrease, step, slider */
    decrease: () => void;
}
/** Available slider component slots @keywords slider, slots, mark, label */
export interface SliderSlots {
    /** Slot for custom mark rendering */
    mark?: (props: SliderMarkSlot) => any;
    /** Slot for minimum thumb label */
    minLabel?: (props: SliderThumbSlot) => any;
    /** Slot for maximum thumb label */
    maxLabel?: (props: SliderThumbSlot) => any;
}
/** Slider CSS class map @keywords slider, classes, styles */
export type SliderClasses = {
    /** Main CSS class */
    main: ConstrClass;
    rail: string;
    thumb: string;
    thumbMin: string;
    thumbMax: string;
    track: string;
    marks: string;
    mark: string;
    label: string;
    select: string;
};