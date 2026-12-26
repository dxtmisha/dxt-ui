// md5:9c2e7dc2219730e2b447496f68b2f9cd true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** SliderField component composition includes slider, field label/message, and icon. @keywords slider field components composition */
export type SliderFieldComponents = SliderComponentInclude & FieldLabelComponentInclude & FieldMessageComponentInclude & IconComponentInclude;
/** SliderField emitted events using slider value type. @keywords slider field events emits */
export type SliderFieldEmits = FieldBasicEmits<SliderValueType>;
/** SliderField exposed API and DOM ref. @keywords slider field expose api dom */
export interface SliderFieldExpose extends FieldBasicExpose<SliderValueType | undefined>, ConstrExpose<HTMLDivElement, object> {}
/** SliderField slots including label and slider slots plus leading/trailing content. @keywords slider field slots leading trailing */
export interface SliderFieldSlots extends FieldLabelSlotsInclude, SliderSlots {
    leading?: (props: any) => any;
    trailing?: (props: any) => any;
}
/** SliderField CSS class map for main, body, labels, inputs, values, and slider. @keywords slider field classes css */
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