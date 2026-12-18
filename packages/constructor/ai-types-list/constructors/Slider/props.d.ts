// md5:c14ba2ccb0095f468df59b9572ca4d2d true
import type { ConstrBind, ListRecord, NumberOrString } from '@dxtmisha/functional';
type SliderPropsToken = {
    selected?: boolean;
    disabled?: boolean;
    vertical?: boolean;
};
/** Slider component properties. @keywords slider, props, range, marks */
export type SliderPropsBasic = ModelProps<SliderValueProp, SliderValueType> & FieldStepProps & EnabledProps & SkeletonPropsInclude & {
    /** Input field name */
    name?: string;
    /** Current value or range */
    value?: SliderValueProp;
    /** List of marks or tick values */
    marks?: ListRecord<SliderMarkItem> | number[];
    /** Snap thumb to nearest mark */
    magnet?: boolean;
    /** Property key for label text */
    keyLabel?: string;
    /** Property key for mark value */
    keyValue?: string;
    /** Required input state */
    required?: boolean;
    /** Range selection mode with two thumbs */
    multiple?: boolean;
    /** Minimum distance between thumbs in range mode */
    minimumDistance?: NumberOrString;
    /** Vertical orientation */
    vertical?: boolean;
    /** Show value label on thumb */
    showThumbLabel?: boolean;
    /** Additional attributes for input element */
    inputAttrs?: ConstrBind<Partial<HTMLInputElement>>;
};
export type SliderProps = SliderPropsBasic & SliderPropsToken;
/** Default property values for Slider. @keywords slider, defaults */
export declare const defaultsSlider: {
    keyLabel: string;
    keyValue: string;
    step: number;
    max: number;
    min: number;
    minimumDistance: number;
    showThumbLabel: boolean;
};