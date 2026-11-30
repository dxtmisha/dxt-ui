// md5:ce782471ecdc29e292a67879a30233c5 true
import type { ConstrClass } from '@dxtmisha/functional';

export type SliderComponents = RippleComponentInclude;

export type SliderEmits = ModelEmits<SliderValueType> & {
    /** Emitted on slider value input. @keywords input, change */
    input: [detail: SliderEventDetail];
    /** Emitted on slider value input with raw value. @keywords input, lite */
    inputLite: [value: SliderValueType];
    /** Emitted on slider value commit. @keywords change, commit */
    change: [detail: SliderEventDetail];
    /** Emitted on slider value commit with raw value. @keywords change, lite */
    changeLite: [value: SliderValueType];
};

export interface SliderExpose {
    /** Gets current slider value. @keywords get, value */
    getValue: () => SliderValueType | undefined;
    /** Sets slider value programmatically. @keywords set, value */
    setValue: (value: SliderValueType) => void;
    /** Increases current value by step. @keywords increase, increment, step */
    increase: () => void;
    /** Decreases current value by step. @keywords decrease, decrement, step */
    decrease: () => void;
}

export interface SliderSlots {
    /** Custom rendering for slider mark elements. @keywords slot, mark */
    mark?: (props: SliderMarkSlot) => any;
    /** Custom label for the minimum thumb. @keywords slot, thumb, min, label */
    minLabel?: (props: SliderThumbSlot) => any;
    /** Custom label for the maximum thumb. @keywords slot, thumb, max, label */
    maxLabel?: (props: SliderThumbSlot) => any;
}

export type SliderClasses = {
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