// md5:500b0055db1f9fe314432fbcae9bf649 true
import type { ConstrBind, ListRecord, NumberOrString } from '@dxtmisha/functional';
type SliderPropsToken = {
    selected?: boolean;
    disabled?: boolean;
    vertical?: boolean;
};
/** Base properties for the Slider component. @keywords slider, props, range, marks */
export type SliderPropsBasic = ModelProps<number | string | [number | string, number | string]> & FieldStepProps & EnabledProps & SkeletonPropsInclude & {
    /** Input field name */
    name?: string;
    /** Current value or range */
    value?: SliderValueProp;
    /** List of marks or tick values */
    marks?: ListRecord<SliderMarkItem> | number[];
    /** Snap thumb position to the nearest mark */
    magnet?: boolean;
    /** Property key for the mark label */
    keyLabel?: string;
    /** Property key for the mark value */
    keyValue?: string;
    /** Whether the field is required */
    required?: boolean;
    /** Range selection mode with two thumbs */
    multiple?: boolean;
    /** Minimum distance between thumbs in range mode */
    minimumDistance?: NumberOrString;
    /** Vertical orientation */
    vertical?: boolean;
    /** Display thumb value label */
    showThumbLabel?: boolean;
    /** Additional attributes for the input element */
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