// md5:b3d72fe4826bedf4b3bf609a45881795 true
import type { ListRecord, NumberOrString } from '@dxtmisha/functional';

type SliderPropsToken = {
    selected?: boolean;
    disabled?: boolean;
    vertical?: boolean;
};

/** Base properties for the Slider component. @keywords slider, props, input, range */
export type SliderPropsBasic = ModelProps<number | string | [
    number | string,
    number | string
]> & FieldStepProps & EnabledProps & SkeletonPropsInclude & {
    /** Input field name. */
    name?: string;
    /** Current slider value or range tuple. */
    value?: SliderValueProp;
    /** List of marks or tick values. */
    marks?: ListRecord<SliderMarkItem> | number[];
    /** Magnetize thumb position to nearest mark. */
    magnet?: boolean;
    /** Property key for text label. */
    keyLabel?: string;
    /** Property key for value. */
    keyValue?: string;
    /** Required state indicator. */
    required?: boolean;
    /** Range selection mode with two thumbs. */
    multiple?: boolean;
    /** Minimum required distance between thumbs in range mode. */
    minimumDistance?: NumberOrString;
    /** Vertical layout orientation. */
    vertical?: boolean;
    /** Show thumb value label element. */
    showThumbLabel?: boolean;
    /** Additional attributes for the input element. */
    inputAttrs?: Partial<HTMLInputElement>;
};

/** Combined incoming properties for the Slider component. @keywords slider, props */
export type SliderProps = SliderPropsBasic & SliderPropsToken;

/** Default property values for the Slider component. @keywords slider, defaults, configuration */
export declare const defaultsSlider: {
    keyLabel: string;
    keyValue: string;
    step: number;
    max: number;
    min: number;
    minimumDistance: number;
    showThumbLabel: boolean;
};