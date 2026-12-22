// md5:646c02e3c06dd8d52bcc0e8515f7c0a0 true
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
/** Token style-flag props of the Field component (focus, disabled, appearance variants, arrow and cancel modes). @keywords field token style flags */
export type FieldPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic, FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic, Progress extends ProgressPropsBasic = ProgressPropsBasic> = IconTrailingPropsInclude<Icon> & PrefixProps & SuffixProps & CaptionProps & FieldLabelPropsInclude<FieldLabel, FieldCounter> & FieldMessagePropsInclude<FieldMessage, FieldCounter> & ProgressPropsInclude<Progress> & EnabledProps & EventClickProps & SkeletonPropsInclude & TextCancelPropsInclude & {
    /** Whether the previous button is disabled. @keywords disabled previous arrow */
    disabledPrevious?: boolean;
    /** Whether the next button is disabled. @keywords disabled next arrow */
    disabledNext?: boolean;
    /** Unique identifier of the field. @keywords id field */
    id?: string | number;
    /** Whether the counter is positioned at the top (works only in the classic style). @keywords counter top classic */
    counterTop?: boolean;
    /** Whether the cancel button is shown. @keywords cancel show button */
    cancelShow?: boolean;
    /** Icon for the left arrow. @keywords arrow left icon */
    iconArrowLeft?: IconValue<Icon>;
    /** Icon for the right arrow. @keywords arrow right icon */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for the plus action. @keywords plus icon */
    iconPlus?: IconValue<Icon>;
    /** Icon for the minus action. @keywords minus icon */
    iconMinus?: IconValue<Icon>;
    /** Icon for the close action. @keywords close icon */
    iconClose?: IconValue<Icon>;
};
/** Incoming props of the Field component: basic props combined with token style flags. @keywords field props */
export type FieldProps = FieldPropsBasic & FieldPropsToken;
/** Default values of Field props: arrow alignment and cancel mode. @keywords field defaults arrowAlign cancel */
export declare const defaultsField: {
    arrowAlign: 'center' | 'right' | 'left';
    cancel: 'auto' | 'always' | 'none';
};