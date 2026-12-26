// md5:6cbde97be1c3599b327e9c407d0c540a true
type SliderPropsToken = {
    selected?: boolean;
    disabled?: boolean;
    vertical?: boolean;
};
/** Basic properties for Slider component. @keywords slider props values range marks vertical */
export type SliderPropsBasic = ModelProps<SliderValueProp, SliderValueType> & FieldStepProps & EnabledProps & SkeletonPropsInclude & TextMaxPropsInclude & TextMinPropsInclude & {
    /** Accessible name of the thumb / Доступное имя ползунка в режиме диапазона. */
    ariaLabel?: string;
    /** ID of the element labelling the thumb. */
    ariaLabelledby?: string;
    /** ID of the element describing the thumb. */
    ariaDescribedby?: string;
    /** Marks the thumb value as invalid. */
    ariaInvalid?: boolean;
    /** Name of the input field. */
    name?: string;
    /** Current value or range. */
    value?: SliderValueProp;
    /** List of marks or tick values. */
    marks?: ListRecord<SliderMarkItem> | number[];
    /** Magnetize thumb position to nearest mark, min or max. */
    magnet?: boolean;
    /** Property key for text label. */
    keyLabel?: string;
    /** Property key for value. */
    keyValue?: string;
    /** Required state. */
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
    inputAttrs?: ConstrBind<Partial<HTMLInputElement>>;
};
/** Incoming Slider properties. @keywords slider props incoming */
export type SliderProps = SliderPropsBasic & SliderPropsToken;
/** Default Slider property values. @keywords slider defaults */
export declare const defaultsSlider: {
    keyLabel: string;
    keyValue: string;
    step: number;
    max: number;
    min: number;
    minimumDistance: number;
    showThumbLabel: boolean;
};
export {};