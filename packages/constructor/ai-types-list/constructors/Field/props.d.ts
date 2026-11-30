// md5:d8da56b679b618f8ee01ca33595c4c28 true
export type FieldPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
    block?: boolean;
    isValue?: boolean;
    basic?: boolean;
    boxed?: boolean;
    tonal?: boolean;
    filled?: boolean;
    outlined?: boolean;
    classic?: boolean;
    arrowCarousel?: boolean;
    arrowStepper?: boolean;
    arrowAlign?: 'center' | 'right' | 'left';
    cancel?: 'auto' | 'always' | 'none';
    align?: 'center' | 'right' | 'left';
    width?: string | 'custom';
};
/** Basic properties for the Field component. @keywords field, input, form, controls */
export type FieldPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = IconTrailingPropsInclude<Icon> & PrefixProps & SuffixProps & CaptionProps & FieldLabelPropsInclude<FieldLabel, FieldCounter> & FieldMessagePropsInclude<FieldMessage, FieldCounter> & ProgressPropsInclude<Progress> & EnabledProps & EventClickProps & SkeletonPropsInclude & TextCancelPropsInclude & {
    /** Disables the previous button */
    disabledPrevious?: boolean;
    /** Disables the next button */
    disabledNext?: boolean;
    /** Unique identifier */
    id?: string | number;
    /** Positions counter at the top */
    counterTop?: boolean;
    /** Toggles cancel button visibility */
    cancelShow?: boolean;
    /** Icon for the left arrow */
    iconArrowLeft?: IconValue<Icon>;
    /** Icon for the right arrow */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for the plus action */
    iconPlus?: IconValue<Icon>;
    /** Icon for the minus action */
    iconMinus?: IconValue<Icon>;
    /** Icon for the close action */
    iconClose?: IconValue<Icon>;
};
export type FieldProps = FieldPropsBasic & FieldPropsToken;
/** Default configuration values for field properties. @keywords field, defaults, options */
export declare const defaultsField: {
    arrowAlign: string;
    cancel: string;
};