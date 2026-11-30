// md5:b25256556f74e8e8191d69f0fe7f24f3 true
type SliderFieldPropsToken = {
    disabled?: boolean;
    vertical?: boolean;
};
/** Basic properties for the SliderField component. @keywords slider, field, props */
export type SliderFieldPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, Slider extends SliderPropsBasic = SliderPropsBasic> = IconTrailingPropsInclude<Icon> & FieldLabelPropsInclude<FieldLabel> & FieldMessagePropsInclude<FieldMessage> & FieldValueProps<SliderValueType> & SliderPropsInclude<Slider> & TextMaxPropsInclude & TextMinPropsInclude & {
    /** Show value in label title. */
    showValueInLabel?: boolean;
    /** Show numeric input text boxes. */
    showInput?: boolean;
    /** Show current value badge. */
    showValue?: boolean;
    /** Text displayed before the component content. */
    labelLeading?: string;
    /** Text displayed after the component content. */
    labelTrailing?: string;
    /** Separator between label title and value. */
    labelSeparator?: string;
};
/** Incoming properties for the SliderField component. @keywords slider, field, props */
export type SliderFieldProps = SliderFieldPropsBasic & SliderFieldPropsToken;
/** Default property values for SliderField. @keywords slider, field, defaults */
export declare const defaultsSliderField: {
    showValue: boolean;
    labelSeparator: string;
    keyLabel: string;
    keyValue: string;
    step: number;
    max: number;
    min: number;
    minimumDistance: number;
    showThumbLabel: boolean;
};