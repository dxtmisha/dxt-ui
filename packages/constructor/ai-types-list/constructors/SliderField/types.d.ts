// md5:dc3df8c3a5786797f9acef53d6a03530 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type SliderFieldComponents = SliderComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude & IconComponentInclude;
export type SliderFieldEmits = FieldBasicEmits<SliderValueType>;
export interface SliderFieldExpose extends FieldBasicExpose<SliderValueType>, ConstrExpose<HTMLDivElement, object> {
}
/** Available slots for SliderField. @keywords slider, field, slots, leading, trailing */
export interface SliderFieldSlots extends FieldLabelSlotsInclude, SliderSlots {
    /** Leading content slot */
    leading?: (props: any) => any;
    /** Trailing content slot */
    trailing?: (props: any) => any;
}
/** CSS class map for SliderField elements. @keywords slider, field, classes */
export type SliderFieldClasses = {
    main: ConstrClass;
    body: string;
    hidden: string;
    labelSlider: string;
    labelLeading: string;
    labelTrailing: string;
    input: string;
    inputMin: string;
    inputMax: string;
    value: string;
    valueMin: string;
    valueMax: string;
    slider: string;
};