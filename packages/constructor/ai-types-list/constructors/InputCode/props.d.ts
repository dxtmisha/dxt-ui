// md5:93580df6cb61670519bbbeaad1bfe917 true
type InputCodePropsToken = {
    validation?: boolean;
};

/** Basic properties for the InputCode component. @keywords input, code, otp, pin, verification */
export type InputCodePropsBasic<InputCodeItem extends InputCodeItemPropsBasic = InputCodeItemPropsBasic, FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic, FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic> = InputCodeItemPropsInclude<InputCodeItem> & Omit<FieldLabelPropsInclude<FieldLabel>, 'counter' | 'counterShow' | 'counterTemplate' | 'counterId' | 'maxlength' | 'fieldCounterAttrs' | 'required'> & Omit<FieldMessagePropsInclude<FieldMessage>, 'counter' | 'counterShow' | 'counterTemplate' | 'counterId' | 'maxlength' | 'fieldCounterAttrs'> & ModelProps & {
    /** Flag for successful input status. */
    success?: boolean;
    /** Flag for loading status. */
    loading?: boolean;
    /** Input code value. */
    value?: string;
    /** Code length. */
    length?: number;
};

export type InputCodeProps = InputCodePropsToken & InputCodePropsBasic;

/** Default configuration and property values for InputCode. @keywords defaults, input-code */
export declare const defaultsInputCode: {
    /** Default code length. */
    length: number;
    /** Validation regular expression. */
    match: RegExp;
    /** Autocomplete mode. */
    autocomplete: string;
    /** Input mode hint for virtual keyboards. */
    inputMode: string;
};