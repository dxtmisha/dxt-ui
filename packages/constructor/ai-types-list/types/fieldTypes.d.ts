// md5:3459967bd9c4ece32c08463118811c24 true
import type { Ref } from 'vue';
import type { ListRecord, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';
export type FieldType = 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
export type FieldElementDom = HTMLInputElement | HTMLTextAreaElement;
export type FieldElementInput = FieldElementDom | HTMLElement | Record<string, any> | undefined;
export type FieldValidityCodeItem = {
    [K in keyof ValidityState]?: string;
};
export type FieldValidityCode = string | FieldValidityCodeItem;
/** Single mask fragment metadata @keywords field, mask, fragment */
export type FieldMaskItem = {
    /** Group key */
    group: string;
    /** Accumulated value */
    value: string;
    /** Maximum fragment length */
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
/** Match configuration for comparing with another field @keywords field, match, validation */
export type FieldMatchItem = {
    /** Target name or input element */
    name?: string | HTMLInputElement;
    /** Custom validation error message */
    validationMessage?: string;
};
export type FieldMatch = string | HTMLInputElement | FieldMatchItem;
/** Default validation group name @keywords validation, group, default */
export declare const FIELD_GROUP_DEFAULT = "check";
/** Base configuration for validation checks @keywords validation, check, pattern */
export type FieldCheckMain = {
    /** Validation group key */
    group?: string;
    /** Related DOM input element */
    input?: FieldElementDom;
    /** Validation pattern or factory */
    pattern?: FieldPatternItemOrFunction;
};
/** Validation check item with check executor @keywords validation, check, validator */
export type FieldCheckItem<Value = any> = FieldCheckMain & {
    /** Executes validation for a value @keywords validate, check */
    check(value: Value): FieldValidationItem<Value>;
};
export type FieldCheckList = Record<string, FieldCheckItem>;
export type FieldInputCheckListInclude = Record<string, FieldInputCheckInclude>;
/** Single field validation result @keywords validation, result, status, validity */
export type FieldValidationItem<Value = any> = FieldCheckMain & {
    /** Custom validation type marker */
    type?: string;
    /** Validation pass status */
    status?: boolean;
    /** Required field flag */
    required?: boolean;
    /** Full value filled flag */
    isFull?: boolean;
    /** Validation message text */
    validationMessage?: string;
    /** Native DOM validity state */
    validity?: ValidityState;
    /** Custom validity message overriding native */
    validityMessage?: string;
    /** Normalized value */
    value: Value;
    /** Raw input value */
    valueInput?: Value;
    /** Additional validation details */
    detail?: Record<string, any>;
};
/** File field value structure with metadata, dimensions, and crop coordinates @keywords file, upload, image, crop */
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
    /** Thumbnail source (URL, data URL, or base64) */
    thumbnail?: string;
    /** Raw File instance */
    file?: File;
};
/** Emitted events for field value lifecycle @keywords field, emits, events, input, change */
export type FieldValueEmits<T = any> = {
    /** Emitted on input while typing */
    input: [event: InputEvent | Event, value: FieldValidationItem<T>];
    /** Lightweight input emit without DOM event */
    inputLite: [value: FieldValidationItem<T>];
    /** Emitted when value is committed */
    change: [event: InputEvent | Event, value: FieldValidationItem<T>];
    /** Lightweight change emit without DOM event */
    changeLite: [value: FieldValidationItem<T>];
    /** Emitted when field receives focus */
    focus: [event: FocusEvent];
    /** Emitted when field loses focus */
    blur: [event: FocusEvent];
};
export type FieldBasicEmits<T = any> = ModelEmits<T> & FieldValueEmits<T>;
/** Exposed public API for basic field components @keywords field, expose, methods, validation */
export type FieldBasicExpose<T = string> = {
    value: Ref<T>;
    /** Returns the current field value @keywords getValue, value */
    getValue: () => T | undefined;
    /** Sets the field value @keywords setValue, value */
    setValue: (value: any) => void;
    /** Clears the field value @keywords clear, reset */
    clear: () => void;
    /** Checks whether the field value changed @keywords isChanged, dirty */
    isChanged: () => boolean;
    /** Validates the field and returns pass status @keywords checkValidity, validate */
    checkValidity: () => boolean;
    /** Returns current validation message @keywords getValidationMessage, error */
    getValidationMessage: () => string;
};
/** Value and constraint properties used by ValueInclude @keywords field, value, props, model */
export type FieldValueProps<Value = any> = ModelProps<Value> & {
    /** Placeholder text when empty */
    placeholder?: string;
    /** Multiple value or selection mode */
    multiple?: boolean;
    /** Maximum allowed value length */
    maxlength?: NumberOrString;
    /** Controlled value without v-model */
    value?: Value;
    /** Additional event payload details */
    detail?: Record<string, any> | undefined;
};
/** Basic HTML input attributes without length or multiple constraints @keywords field, props, basic, input */
export type FieldBasicProps<Value = any> = Omit<FieldValueProps<Value>, 'multiple' | 'maxlength'> & {
    /** Input element type */
    type?: 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
    /** Input name attribute */
    name?: string;
    /** Input id attribute */
    id?: string | number;
    /** Required field flag */
    required?: boolean;
    /** Readonly state */
    readonly?: boolean;
    /** Disabled state */
    disabled?: boolean;
    /** Autofocus on mount */
    autofocus?: boolean;
    /** Tab navigation order */
    tabindex?: number;
    /** Associated form element id */
    form?: string;
    /** Custom validation error text or validity code map */
    validationCode?: FieldValidityCode;
    /** Standard validation message overriding default */
    validationMessage?: string;
    /** Match configuration to compare against another field */
    match?: FieldMatch;
    /** Additional attributes passed to native input */
    inputAttrs?: Record<string, any>;
};
/** Numeric step and range constraint properties @keywords field, numeric, step, min, max */
export type FieldStepProps = {
    step?: NumberOrString;
    min?: NumberOrString;
    max?: NumberOrString;
};
/** Numeric input arrow controls configuration @keywords field, arrow, stepper, number */
export type FieldArrowProps = {
    /** Arrow control display mode */
    arrow?: 'auto' | 'carousel' | 'stepper' | 'none';
    /** Step size for arrow controls */
    arrowStep?: NumberOrString;
    /** Arrow controls alignment */
    arrowAlign?: 'center' | 'right' | 'left';
};
export type FieldLengthProps = {
    minlength?: NumberOrString;
    maxlength?: NumberOrString;
};
export type FieldPatternProps = {
    pattern?: string;
};
/** UX input control attributes for keyboard and text behavior @keywords field, ux, autocomplete, inputMode */
export type FieldUxProps = {
    /** Browser autocomplete hint */
    autocomplete?: string;
    /** Auto capitalization mode */
    autocapitalize?: 'off' | 'none' | 'sentences' | 'words' | 'characters' | string;
    /** Virtual keyboard input mode hint */
    inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string;
    /** Enter key label hint */
    enterKeyHint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send' | string;
    /** Spellcheck enabled flag */
    spellcheck?: boolean | 'true' | 'false';
    /** Autocorrect mode for iOS/Safari */
    autocorrect?: 'on' | 'off' | string;
};
/** Composite props for standard textual and numeric inputs @keywords field, input, props, password */
export type FieldInputProps<Value = any> = FieldBasicProps<Value> & FieldStepProps & FieldArrowProps & FieldLengthProps & FieldPatternProps & FieldUxProps & {
    /** Datalist element id reference */
    list?: string;
    /** Icon name for visible password state */
    iconVisibility?: string;
    /** Icon name for hidden password state */
    iconVisibilityOff?: string;
};
export type FieldInputPhoneProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & FieldPatternProps & {
    autocomplete?: string;
};
export type FieldInputSocialProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & {
    autocomplete?: string;
};
/** Props for file input elements @keywords field, file, upload, props */
export type FieldInputFileProps<Value = FieldFileValue> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** Allow selecting multiple files */
    multiple?: boolean;
    /** Accepted file MIME types or extensions */
    accept?: string;
    /** Media capture mode for mobile devices */
    capture?: string | boolean;
    /** Maximum allowed file size in bytes */
    maxFileSize?: number;
};
/** Props for checkbox and radio inputs @keywords field, checkbox, radio, props */
export type FieldInputCheckProps<Value = boolean> = Omit<FieldBasicProps<Value>, 'type'> & FieldUxProps & {
    /** Value emitted when checked */
    valueVariant?: NumberOrStringOrBoolean;
    /** Value emitted when unchecked */
    valueVariantHide?: NumberOrStringOrBoolean;
    /** Indeterminate state for checkbox */
    indeterminate?: boolean;
};
/** Props for textarea elements with sizing and wrapping @keywords field, textarea, props */
export type FieldTextareaProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** Visible text rows count */
    rows?: NumberOrString;
    /** Visible text columns count */
    cols?: NumberOrString;
    /** Text wrapping mode */
    wrap?: 'soft' | 'hard' | 'off' | string;
    /** CSS field-sizing behavior */
    fieldSizing?: 'content' | 'fixed' | string;
};
/** Props for select elements supporting single and multiple selection @keywords field, select, option, props */
export type FieldSelectProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & Omit<FieldStepProps, 'min' | 'step'> & FieldArrowProps & FieldUxProps & {
    /** Available option items list */
    option?: ListRecord;
    /** Multiple selection mode */
    multiple?: boolean;
    /** Selection visual style */
    selectionStyle?: ListItemPropsBasic['selectionStyle'] | 'auto';
};
export type FieldSelectLiteProps<Value = any> = Omit<FieldSelectProps<Value>, 'placeholder' | 'validationMessage' | 'validationCode' | 'arrow' | 'arrowAlign' | 'arrowStep'>;
/** Props for slider input elements @keywords field, slider, range, props */
export type FieldSliderProps<Value = any> = Omit<FieldBasicProps<Value>, 'type' | 'match'> & FieldStepProps & {
    /** Range selection mode with two thumbs */
    multiple?: boolean;
};
/** Combined union of all field component properties @keywords field, props, all */
export type FieldAllProps<Value = any> = FieldInputProps<Value> & FieldInputFileProps<Value> & FieldInputCheckProps<Value> & FieldTextareaProps<Value> & FieldSelectProps<Value> & FieldSliderProps<Value>;