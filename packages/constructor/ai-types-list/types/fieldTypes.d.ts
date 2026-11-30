// md5:387c84645c83d0f5bf3f769bf8239792 true
import type { Ref } from 'vue';
import type { ListRecord, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';

export type FieldType = 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
export type FieldElementDom = HTMLInputElement | HTMLTextAreaElement;
export type FieldElementInput = FieldElementDom | HTMLElement | Record<string, any> | undefined;
export type FieldValidityCodeItem = {
    [K in keyof ValidityState]?: string;
};
export type FieldValidityCode = string | FieldValidityCodeItem;

/** Mask fragment metadata with accumulated characters and caret position. @keywords mask, input_mask */
export type FieldMaskItem = {
    group: string;
    value: string;
    maxLength: number;
    full: boolean;
    end: boolean;
    chars: string[];
};

export type FieldMasks = Record<string, FieldMaskItem>;
export type FieldPatternElement = Partial<HTMLInputElement>;
export type FieldPatternItem = string | FieldPatternElement;
export type FieldPatternItemOrFunction = FieldPatternItem | ((item?: FieldMasks) => FieldPatternItem);
export type FieldPatternList = Record<string, FieldPatternItemOrFunction>;
export type FieldMatchItem = {
    name?: string | HTMLInputElement;
    validationMessage?: string;
};
export type FieldMatch = string | HTMLInputElement | FieldMatchItem;
export type FieldCheckMain = {
    group?: string;
    input?: FieldElementDom;
    pattern?: FieldPatternItemOrFunction;
};

/** Validation check descriptor with a validation execution method. @keywords validator, check */
export type FieldCheckItem<Value = any> = FieldCheckMain & {
    /** Validates the given value against configured rules. @keywords check, validate */
    check(value: Value): FieldValidationItem<Value>;
};

export type FieldCheckList = Record<string, FieldCheckItem>;

/** Comprehensive validation result for field values. @keywords validation, validity, result */
export type FieldValidationItem<Value = any> = FieldCheckMain & {
    type?: string;
    status?: boolean;
    required?: boolean;
    isFull?: boolean;
    validationMessage?: string;
    validity?: ValidityState;
    validityMessage?: string;
    value: Value;
    valueInput?: Value;
    detail?: Record<string, any>;
};

/** File field value metadata, dimensions, crop area, and file instance. @keywords file, upload, media */
export type FieldFileValue = {
    id?: string | number;
    value?: string;
    name?: string;
    type?: string;
    size?: number;
    width?: number;
    height?: number;
    lastModified?: number;
    crop?: CropAreaCoordinator;
    thumbnail?: string;
    file?: File;
};

/** Event emitter types for field value interactions and focus lifecycle. @keywords events, emits, input */
export type FieldValueEmits<T = any> = {
    input: [event: InputEvent | Event, value: FieldValidationItem<T>];
    inputLite: [value: FieldValidationItem<T>];
    change: [event: InputEvent | Event, value: FieldValidationItem<T>];
    changeLite: [value: FieldValidationItem<T>];
    focus: [event: FocusEvent];
    blur: [event: FocusEvent];
};

/** Standard field component emitted events. @keywords events, emits */
export type FieldBasicEmits<T = any> = ModelEmits<T> & FieldValueEmits<T>;

/** Exposed methods and properties for field component instances. @keywords expose, api */
export type FieldBasicExpose<T = string> = {
    value: Ref<T>;
    /** Returns current field value. @keywords getValue, read */
    getValue: () => T | undefined;
    /** Sets current field value. @keywords setValue, write */
    setValue: (value: any) => void;
    /** Clears the current field value. @keywords clear, reset */
    clear: () => void;
    /** Checks whether the field value was changed. @keywords isChanged, dirty */
    isChanged: () => boolean;
    /** Evaluates input validity against constraints. @keywords checkValidity, validate */
    checkValidity: () => boolean;
    /** Returns the active validation message. @keywords getValidationMessage, error */
    getValidationMessage: () => string;
};

/** Field value and value-constraint properties. @keywords props, value */
export type FieldValueProps<Value = any> = ModelProps<Value> & {
    placeholder?: string;
    multiple?: boolean;
    maxlength?: NumberOrString;
    value?: Value;
    detail?: Record<string, any> | undefined;
};

/** Core HTML input attributes, matching rule, and validation properties. @keywords props, basic */
export type FieldBasicProps<Value = any> = Omit<FieldValueProps<Value>, 'multiple' | 'maxlength'> & {
    type?: 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
    name?: string;
    id?: string | number;
    required?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    autofocus?: boolean;
    tabindex?: number;
    form?: string;
    validationCode?: FieldValidityCode;
    validationMessage?: string;
    match?: FieldMatch;
    inputAttrs?: Record<string, any>;
};

export type FieldStepProps = {
    step?: NumberOrString;
    min?: NumberOrString;
    max?: NumberOrString;
};

export type FieldArrowProps = {
    arrow?: 'auto' | 'carousel' | 'stepper' | 'none';
    arrowStep?: NumberOrString;
    arrowAlign?: 'center' | 'right' | 'left';
};

export type FieldLengthProps = {
    minlength?: NumberOrString;
    maxlength?: NumberOrString;
};

export type FieldPatternProps = {
    pattern?: string;
};

/** Browser and virtual keyboard input control properties. @keywords ux, keyboard, hints */
export type FieldUxProps = {
    autocomplete?: string;
    autocapitalize?: 'off' | 'none' | 'sentences' | 'words' | 'characters' | string;
    inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string;
    enterKeyHint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send' | string;
    spellcheck?: boolean | 'true' | 'false';
    autocorrect?: 'on' | 'off' | string;
};

/** Standard text and numeric input props. @keywords props, input */
export type FieldInputProps<Value = any> = FieldBasicProps<Value> & FieldStepProps & FieldArrowProps & FieldLengthProps & FieldPatternProps & FieldUxProps & {
    list?: string;
    iconVisibility?: string;
    iconVisibilityOff?: string;
};

export type FieldInputPhoneProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & FieldPatternProps & {
    autocomplete?: string;
};

export type FieldInputSocialProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & {
    autocomplete?: string;
};

/** File input component properties. @keywords props, file, upload */
export type FieldInputFileProps<Value = FieldFileValue> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    multiple?: boolean;
    accept?: string;
    capture?: string | boolean;
    maxFileSize?: number;
};

/** Checkbox and radio input properties. @keywords props, checkbox, radio */
export type FieldInputCheckProps<Value = boolean> = Omit<FieldBasicProps<Value>, 'type'> & FieldUxProps & {
    valueVariant?: NumberOrStringOrBoolean;
    valueVariantHide?: NumberOrStringOrBoolean;
    indeterminate?: boolean;
};

/** Textarea element properties with sizing and wrapping controls. @keywords props, textarea */
export type FieldTextareaProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    rows?: NumberOrString;
    cols?: NumberOrString;
    wrap?: 'soft' | 'hard' | 'off' | string;
    fieldSizing?: 'content' | 'fixed' | string;
};

/** Select component properties for single and multiple selection. @keywords props, select */
export type FieldSelectProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & Omit<FieldStepProps, 'min' | 'step'> & FieldArrowProps & FieldUxProps & {
    option?: ListRecord;
    multiple?: boolean;
    selectionStyle?: ListItemPropsBasic['selectionStyle'] | 'auto';
};

export type FieldSelectLiteProps<Value = any> = Omit<FieldSelectProps<Value>, 'placeholder' | 'validationMessage' | 'validationCode' | 'arrow' | 'arrowAlign' | 'arrowStep'>;

/** Slider input properties supporting single and range modes. @keywords props, slider, range */
export type FieldSliderProps<Value = any> = Omit<FieldBasicProps<Value>, 'type' | 'match'> & FieldStepProps & {
    multiple?: boolean;
};

/** Comprehensive composite properties for all field types. @keywords props, all, composite */
export type FieldAllProps<Value = any> = FieldInputProps<Value> & FieldInputFileProps<Value> & FieldInputCheckProps<Value> & FieldTextareaProps<Value> & FieldSelectProps<Value> & FieldSliderProps<Value>;