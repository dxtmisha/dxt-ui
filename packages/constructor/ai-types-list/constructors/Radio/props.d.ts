// md5:b45c1d53e14dd4fd6deadd02b05a5538 true
type RadioPropsToken = {
    block?: boolean;
    adaptive?: 'rightAlways';
    container?: boolean;
    required?: boolean;
    itemCenter?: boolean;
    focus?: boolean;
    disabled?: boolean;
};
export type RadioPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = CheckboxPropsBasic<Image, FieldMessage, FieldCounter, Progress>;
export type RadioProps = RadioPropsBasic & RadioPropsToken;
/** Default values for Radio component properties. @keywords radio, defaults */
export declare const defaultsRadio: {
    block: boolean;
    itemCenter: boolean;
    modelValue: undefined;
    valueVariant: undefined;
    valueVariantHide: string;
};