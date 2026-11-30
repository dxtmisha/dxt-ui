// md5:a3370e171820a2b39e5268830956d1cd true
import type { ConstrStyles, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';

/** Slider handle focus type. @keywords slider, focus, handle */
export declare enum SliderFocusType {
    min = "min",
    max = "max"
}

export type SliderValueType = number | [number, number];

export type SliderValueProp = NumberOrString | [NumberOrString, NumberOrString];

export type SliderMarkItemValue = NumberOrStringOrBoolean | undefined;

/** Single slider mark item configuration. @keywords slider, mark, config */
export type SliderMarkItem = {
    mark: number;
    value?: SliderMarkItemValue;
    label: string;
    style?: ConstrStyles;
};

export type SliderMarkList = SliderMarkItem[];

/** Slider thumb label slot payload. @keywords slider, thumb, slot */
export type SliderThumbSlot = {
    value: number;
    item: SliderMarkItem;
};

/** Slider mark slot payload. @keywords slider, mark, slot */
export type SliderMarkSlot = {
    item: SliderMarkItem;
};

/** Slider change event detail payload. @keywords slider, event, detail */
export type SliderEventDetail = {
    mark: SliderValueType;
    item: SliderMarkItem | [SliderMarkItem, SliderMarkItem];
    value?: SliderMarkItemValue | [SliderMarkItemValue, SliderMarkItemValue];
};

/** Slider subcomponent inclusion configuration. @keywords slider, component, include */
export type SliderComponentInclude = {
    slider?: object;
};

/** Slider property injection contract. @keywords slider, props, include */
export type SliderPropsInclude<Slider extends SliderPropsBasic = SliderPropsBasic> = SliderPropsBasic & {
    sliderAttrs?: Slider;
};