// md5:abb4b2a6efc15276b4b2d0c894ef0f26 true
import type { Ref } from 'vue';
import type { ConstrBind, ListRecord, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';
export type FieldType = 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
export type FieldElementDom = HTMLInputElement | HTMLTextAreaElement;
export type FieldElementInput = FieldElementDom | HTMLElement | Record<string, any> | undefined;
export type FieldValidityCodeItem = {
    [K in keyof ValidityState]?: string;
};
export type FieldValidityCode = string | FieldValidityCodeItem;
/** Single mask fragment metadata @keywords mask, fragment */
export type FieldMaskItem = {
    /** Group key */
    group: string;
    /** Accumulated value */
    value: string;
    /** Max length for fragment */
    maxLength: number;
    /** Fragment filled flag */
    full: boolean;
    /** Caret end flag */
    end: boolean;
    /** Characters extracted from value */
    chars: string[];
};
export type FieldMasks = Record<string, FieldMaskItem>;
export type FieldPatternElement = Partial<HTMLInputElement>;
export type FieldPatternItem = string | FieldPatternElement;
export type FieldPatternItemOrFunction = FieldPatternItem | ((item?: FieldMasks) => FieldPatternItem);
export type FieldPatternList = Record<string, FieldPatternItemOrFunction>;
/** Match validation configuration @keywords match, validation */
export type FieldMatchItem = {
    /** Target name or input element */
    name?: string | HTMLInputElement;
    /** Custom validation error message */
    validationMessage?: string;
};
export type FieldMatch = string | HTMLInputElement | FieldMatchItem;
/** Default validation group name */
export declare const FIELD_GROUP_DEFAULT = "check";
/** Base data for validation check @keywords validation, check */
export type FieldCheckMain = {
    /** Group key */
    group?: string;
    /** Related input element */
    input?: FieldElementDom;
    /** Validation pattern */
    pattern?: FieldPatternItemOrFunction;
};
/** Validation check item @keywords validation, check */
export type FieldCheckItem<Value = any> = FieldCheckMain & {
    /** Run validation check for value @keywords validate, check */
    check(value: Value): FieldValidationItem<Value>;
};
export type FieldCheckList = Record<string, FieldCheckItem>;
export type FieldInputCheckListInclude = Record<string, FieldInputCheckInclude>;
/** Single validation result @keywords validation, result, validity */
export type FieldValidationItem<Value = any> = FieldCheckMain & {
    /** Custom type marker */
    type?: string;
    /** Validation pass status */
    status?: boolean;
    /** Required flag */
    required?: boolean;
    /** Full value flag */
    isFull?: boolean;
    /** Validation message text */
    validationMessage?: string;
    /** Native validity state */
    validity?: ValidityState;
    /** Custom validity message overriding native */
    validityMessage?: string;
    /** Original value */
    value: Value;
    /** Raw input value */
    valueInput?: Value;
    /** Extra validation details */
    detail?: Record<string, any>;
};
/** File field value structure with metadata, source, dimensions, and crop coordinates @keywords file, upload, crop, thumbnail */
export type FieldFileValue = {
    /** Unique item identifier */
    id?: string | number;
    /** File or image source (URL, data URL, or base64) */
    value?: string;
    /** File name */
    name?: string;
    /** File MIME type */
    type?: string;
    /** File size in bytes */
    size?: number;
    /** Media width in pixels */
    width?: number;
    /** Media height in pixels */
    height?: number;
    /** Last modified timestamp */
    lastModified?: number;
    /** Crop coordinates [top, right, bottom, left] */
    crop?: CropAreaCoordinator;
    /** Thumbnail image source (URL, data URL, or base64) */
    thumbnail?: string;
    /** Raw File instance */
    file?: File;
};
/** Emitted events for field value handling @keywords emits, events, input, change, focus, blur */
export type FieldValueEmits<T = any> = {
    /** Emitted on input events while typing */
    input: [
        event: InputEvent | Event,
        value: FieldValidationItem<T>
    ];
    /** Lightweight input emit without DOM event */
    inputLite: [
        value: FieldValidationItem<T>
    ];
    /** Emitted when value is committed */
    change: [
        event: InputEvent | Event,
        value: FieldValidationItem<T>
    ];
    /** Lightweight change emit without DOM event */
    changeLite: [
        value: FieldValidationItem<T>
    ];
    /** Emitted when field receives focus */
    focus: [
        event: FocusEvent
    ];
    /** Emitted when field loses focus */
    blur: [
        event: FocusEvent
    ];
};
export type FieldBasicEmits<T = any> = ModelEmits<T> & FieldValueEmits<T>;
/** Exposed API for basic field functionality @keywords expose, field, value, validation */
export type FieldBasicExpose<T = string> = {
    value: Ref<T>;
    /** Returns the current value @keywords getValue, value */
    getValue: () => T | undefined;
    /** Sets the field value @keywords setValue, value */
    setValue: (value: any) => void;
    /** Clears the field value @keywords clear, reset */
    clear: () => void;
    /** Checks whether the field was modified @keywords isChanged, dirty */
    isChanged: () => boolean;
    /** Validates the field and returns status @keywords checkValidity, validate */
    checkValidity: () => boolean;
    /** Returns current validation message @keywords getValidationMessage, error */
    getValidationMessage: () => string;
};
/** Value and constraint properties used by ValueInclude @keywords value, props, maxlength, multiple */
export type FieldValueProps<Value = any> = ModelProps<Value> & {
    /** Placeholder text when value is empty */
    placeholder?: string;
    /** Multiple selection or value mode */
    multiple?: boolean;
    /** Maximum allowed value length */
    maxlength?: NumberOrString;
    /** Controlled value without v-model */
    value?: Value;
    /** Additional event details */
    detail?: Record<string, any> | undefined;
};
/** Basic HTML input attributes without multiple and maxlength constraints @keywords input, props, attributes, validation */
export type FieldBasicProps<Value = any> = Omit<FieldValueProps<Value>, 'multiple' | 'maxlength'> & {
    /** Input type */
    type?: 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
    /** Input name attribute */
    name?: string;
    /** Input id attribute */
    id?: string | number;
    /** Required flag */
    required?: boolean;
    /** Readonly state */
    readonly?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Autofocus flag */
    autofocus?: boolean;
    /** Tab index order */
    tabindex?: number;
    /** Associated form id */
    form?: string;
    /** Validation error text or map of texts */
    validationCode?: FieldValidityCode;
    /** Standard validation message overriding default */
    validationMessage?: string;
    /** Match configuration for comparing with another field */
    match?: FieldMatch;
    /** Additional attributes for the input element */
    inputAttrs?: ConstrBind<Record<string, any>>;
};
/** Numeric stepping and range constraint props @keywords step, min, max, numeric */
export type FieldStepProps = {
    /** Step size for numeric inputs */
    step?: NumberOrString;
    /** Minimum value */
    min?: NumberOrString;
    /** Maximum value */
    max?: NumberOrString;
};
/** Input arrow control props for numeric fields @keywords arrow, stepper, number */
export type FieldArrowProps = {
    /** Arrow display type */
    arrow?: 'auto' | 'carousel' | 'stepper' | 'none';
    /** Step size for input arrows */
    arrowStep?: NumberOrString;
    /** Arrow alignment */
    arrowAlign?: 'center' | 'right' | 'left';
};
/** Text length constraint props @keywords minlength, maxlength, length */
export type FieldLengthProps = {
    /** Minimum length */
    minlength?: NumberOrString;
    /** Maximum length */
    maxlength?: NumberOrString;
};
/** Validation pattern prop @keywords pattern, regexp */
export type FieldPatternProps = {
    /** Validation regexp pattern */
    pattern?: string;
};
/** UX input control attributes @keywords autocomplete, inputMode, spellcheck, ux */
export type FieldUxProps = {
    /** Autocomplete hint */
    autocomplete?: string;
    /** Auto capitalization mode */
    autocapitalize?: 'off' | 'none' | 'sentences' | 'words' | 'characters' | string;
    /** Virtual keyboard input mode hint */
    inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string;
    /** Enter key hint */
    enterKeyHint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send' | string;
    /** Spellcheck flag */
    spellcheck?: boolean | 'true' | 'false';
    /** Autocorrect mode */
    autocorrect?: 'on' | 'off' | string;
};
/** Composite props for standard textual and numeric inputs @keywords input, props, datalist, password */
export type FieldInputProps<Value = any> = FieldBasicProps<Value> & FieldStepProps & FieldArrowProps & FieldLengthProps & FieldPatternProps & FieldUxProps & {
    /** Datalist id reference */
    list?: string;
    /** Icon name for visible password state */
    iconVisibility?: string;
    /** Icon name for hidden password state */
    iconVisibilityOff?: string;
};
/** Props for phone input fields @keywords phone, tel, props */
export type FieldInputPhoneProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & FieldPatternProps & {
    /** Autocomplete hint */
    autocomplete?: string;
};
/** Props for social input fields @keywords social, props */
export type FieldInputSocialProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & {
    /** Autocomplete hint */
    autocomplete?: string;
};
/** Props for file input fields @keywords file, upload, accept, capture */
export type FieldInputFileProps<Value = FieldFileValue> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** Multiple files selection flag */
    multiple?: boolean;
    /** Accepted file MIME types or extensions */
    accept?: string;
    /** Media capture mode */
    capture?: string | boolean;
    /** Maximum file size in bytes */
    maxFileSize?: number;
};
/** Props for checkbox and radio inputs @keywords checkbox, radio, check, indeterminate */
export type FieldInputCheckProps<Value = boolean> = Omit<FieldBasicProps<Value>, 'type'> & FieldUxProps & {
    /** Value when checked */
    valueVariant?: NumberOrStringOrBoolean;
    /** Value when unchecked */
    valueVariantHide?: NumberOrStringOrBoolean;
    /** Indeterminate visual state for checkbox */
    indeterminate?: boolean;
};
/** Props for textarea elements with sizing and wrapping @keywords textarea, rows, cols, wrap */
export type FieldTextareaProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** Number of visible text lines */
    rows?: NumberOrString;
    /** Number of visible columns */
    cols?: NumberOrString;
    /** Text wrapping mode */
    wrap?: 'soft' | 'hard' | 'off' | string;
    /** CSS field-sizing mode */
    fieldSizing?: 'content' | 'fixed' | string;
};
/** Props for select elements supporting single and multiple selection @keywords select, option, multiple */
export type FieldSelectProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & Omit<FieldStepProps, 'min' | 'step'> & FieldArrowProps & FieldUxProps & {
    /** Selected list option */
    option?: ListRecord;
    /** Multiple selection mode */
    multiple?: boolean;
    /** Selection visual style */
    selectionStyle?: ListItemPropsBasic['selectionStyle'] | 'auto';
};
export type FieldSelectLiteProps<Value = any> = Omit<FieldSelectProps<Value>, 'placeholder' | 'validationMessage' | 'validationCode' | 'arrow' | 'arrowAlign' | 'arrowStep'>;
/** Props for slider input elements @keywords slider, range, props */
export type FieldSliderProps<Value = any> = Omit<FieldBasicProps<Value>, 'type' | 'match'> & FieldStepProps & {
    /** Range selection mode with two thumbs */
    multiple?: boolean;
};
/** Combined properties for all field types @keywords field, props, all */
export type FieldAllProps<Value = any> = FieldInputProps<Value> & FieldInputFileProps<Value> & FieldInputCheckProps<Value> & FieldTextareaProps<Value> & FieldSelectProps<Value> & FieldSliderProps<Value>;