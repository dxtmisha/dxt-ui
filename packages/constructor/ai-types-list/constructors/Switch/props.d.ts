// md5:d8feb8844f40bff7a45a11b091962342 true
type SwitchPropsToken = {
    block?: boolean;
    adaptive?: 'rightAlways';
    container?: boolean;
    required?: boolean;
    itemCenter?: boolean;
    focus?: boolean;
    disabled?: boolean;
};
export type SwitchPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = CheckboxPropsBasic<Image, FieldMessage, FieldCounter, Progress>;
export type SwitchProps = SwitchPropsBasic & SwitchPropsToken;
/** Default property values for the Switch component. @keywords switch, defaults */
export declare const defaultsSwitch: {
    block: boolean;
    itemCenter: boolean;
    modelValue: undefined;
    value: undefined;
    valueVariant: undefined;
    valueVariantHide: string;
};