// md5:fefdaa167c53b54ad6e4d62c103d9034 true
import type { ConstrBind, ConstrStyles, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';
export declare enum SliderFocusType {
    min = "min",
    max = "max"
}
export type SliderValueType = number | [number, number];
export type SliderValueProp = NumberOrString | [NumberOrString, NumberOrString];
export type SliderMarkItemValue = NumberOrStringOrBoolean | undefined;
/** Single slider mark item configuration @keywords slider, mark, item */
export type SliderMarkItem = {
    /** Numeric mark position */
    mark: number;
    /** Associated value payload */
    value?: SliderMarkItemValue;
    /** Display label text */
    label: string;
    /** Custom CSS styles */
    style?: ConstrStyles;
};
export type SliderMarkList = SliderMarkItem[];
/** Slider thumb label slot payload @keywords slider, thumb, slot */
export type SliderThumbSlot = {
    /** Current numeric thumb value */
    value: number;
    /** Mark item configuration */
    item: SliderMarkItem;
};
/** Slider mark slot payload @keywords slider, mark, slot */
export type SliderMarkSlot = {
    /** Mark item configuration */
    item: SliderMarkItem;
};
/** Event detail emitted on slider changes @keywords slider, event, detail */
export type SliderEventDetail = {
    /** Current mark value or range pair */
    mark: SliderValueType;
    /** Mark item or range pair of mark items */
    item: SliderMarkItem | [SliderMarkItem, SliderMarkItem];
    /** Target value payload */
    value?: SliderMarkItemValue | [SliderMarkItemValue, SliderMarkItemValue];
};
/** Components required for slider functionality @keywords slider, component, include */
export type SliderComponentInclude = {
    /** Slider component configuration */
    slider?: object;
};
/** Props extension for including slider attributes @keywords slider, props, include */
export type SliderPropsInclude<Slider extends SliderPropsBasic = SliderPropsBasic> = SliderPropsBasic & {
    /** Additional attributes for the slider component */
    sliderAttrs?: ConstrBind<Slider>;
};