// md5:d8b43ff057dffd518c0b95ad68ecc4c0 true
type FieldPropsToken = {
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
/** Basic properties for the Field component. @keywords field props */
export type FieldPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = IconTrailingPropsInclude<Icon> & PrefixProps & SuffixProps & CaptionProps & FieldLabelPropsInclude<FieldLabel, FieldCounter> & FieldMessagePropsInclude<FieldMessage, FieldCounter> & ProgressPropsInclude<Progress> & EnabledProps & EventClickProps & SkeletonPropsInclude & TextCancelPropsInclude & {
    /** Disables the previous button. */
    disabledPrevious?: boolean;
    /** Disables the next button. */
    disabledNext?: boolean;
    /** Unique field identifier. */
    id?: string | number;
    /** Display text used to size the scoreboard spacer when no `[data-length]` input exists. */
    spaceValue?: string;
    /** Positions the counter at the top (classic style only). */
    counterTop?: boolean;
    /** Shows the cancel button. */
    cancelShow?: boolean;
    /** Icon for the left arrow. */
    iconArrowLeft?: IconValue<Icon>;
    /** Icon for the right arrow. */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for the plus action. */
    iconPlus?: IconValue<Icon>;
    /** Icon for the minus action. */
    iconMinus?: IconValue<Icon>;
    /** Icon for the close action. */
    iconClose?: IconValue<Icon>;
};
/** Incoming properties for the Field component. @keywords field props */
export type FieldProps = FieldPropsBasic & FieldPropsToken;
/** Default values for Field component properties. @keywords field defaults */
export declare const defaultsField: {
    arrowAlign: string;
    cancel: string;
};