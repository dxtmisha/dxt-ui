// md5:5cf5a8f047db1813effa33fb24a70e8f true
type SwitchPropsToken = {
    block?: boolean;
    adaptive?: 'rightAlways';
    container?: boolean;
    required?: boolean;
    itemCenter?: boolean;
    focus?: boolean;
    disabled?: boolean;
};

/** Basic properties for the Switch component. @keywords switch, props, basic */
export type SwitchPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = CheckboxPropsBasic<Image, FieldMessage, FieldCounter, Progress>;

/** Switch component input properties. @keywords switch, props */
export type SwitchProps = SwitchPropsBasic & SwitchPropsToken;

/** Default property values for the Switch component. @keywords switch, defaults */
export declare const defaultsSwitch: {
    block: boolean;
    itemCenter: boolean;
    modelValue: undefined;
    valueVariant: undefined;
    valueVariantHide: string;
};