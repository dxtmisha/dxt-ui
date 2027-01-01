// md5:41e29cce5fb6ba4e6e31bda5c0a7f567 true
import type { Ref } from 'vue';
import type { ConstrBind, ListRecord, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';
/** Supported field types. @keywords field input types */
export type FieldType = 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
/** Base input or textarea DOM element. @keywords input textarea DOM element */
export type FieldElementDom = HTMLInputElement | HTMLTextAreaElement;
/** Any supported field element (native, wrapper, record). @keywords field element input wrapper record */
export type FieldElementInput = FieldElementDom | HTMLElement | Record<string, any> | undefined;
/** Map validity flags to custom messages. @keywords validity code custom message */
export type FieldValidityCodeItem = {
    [K in keyof ValidityState]?: string;
};
/** Global validation message or map. @keywords validity code message */
export type FieldValidityCode = string | FieldValidityCodeItem;
/** Single mask fragment meta. @keywords mask fragment meta */
export type FieldMaskItem = {
    /** Group key. */
    group: string;
    /** Accumulated value. */
    value: string;
    /** Max length for fragment. */
    maxLength: number;
    /** Fragment filled flag. */
    full: boolean;
    /** Caret end flag. */
    end: boolean;
    /** Characters extracted from value. */
    chars: string[];
};
/** Masks data split by groups. @keywords masks groups record */
export type FieldMasks = Record<string, FieldMaskItem>;
/** Partial input element for pattern. @keywords pattern element input */
export type FieldPatternElement = Partial<HTMLInputElement>;
/** Pattern string or element. @keywords pattern item element */
export type FieldPatternItem = string | FieldPatternElement;
/** Pattern or factory function. @keywords pattern function factory */
export type FieldPatternItemOrFunction = FieldPatternItem | ((item?: FieldMasks) => FieldPatternItem);
/** Named pattern list. @keywords pattern list named */
export type FieldPatternList = Record<string, FieldPatternItemOrFunction>;
/** Match config object. @keywords match config validation */
export type FieldMatchItem = {
    /** Target name or element. */
    name?: string | HTMLInputElement;
    /** Custom validation message. */
    validationMessage?: string;
};
/** Match definition (string | element | object). @keywords match definition validation */
export type FieldMatch = string | HTMLInputElement | FieldMatchItem;
/** Default validation group name. @keywords validation group default */
export declare const FIELD_GROUP_DEFAULT = "check";
/** Base data for validation check. @keywords check main validation */
export type FieldCheckMain = {
    /** Group key. */
    group?: string;
    /** Related input element. */
    input?: FieldElementDom;
    /** Pattern used. */
    pattern?: FieldPatternItemOrFunction;
};
/** Check item interface. @keywords check item validation */
export type FieldCheckItem<Value = any> = FieldCheckMain & {
    /** Run validation for value. */
    check(value: Value): FieldValidationItem<Value>;
};
/** Map of check items. @keywords check list map */
export type FieldCheckList = Record<string, FieldCheckItem>;
/** List of input check classes. @keywords input check list include */
export type FieldInputCheckListInclude = Record<string, FieldInputCheckInclude>;
/** Single validation result. @keywords validation result item */
export type FieldValidationItem<Value = any> = FieldCheckMain & {
    /** Custom type marker. */
    type?: string;
    /** Pass status. */
    status?: boolean;
    /** Required flag. */
    required?: boolean;
    /** Full value flag. */
    isFull?: boolean;
    /** Message text. */
    validationMessage?: string;
    /** Native validity state. */
    validity?: ValidityState;
    /** Custom validity message (overrides native). */
    validityMessage?: string;
    /** Original value. */
    value: Value;
    /** Raw input value. */
    valueInput?: Value;
    /** Extra details. */
    detail?: Record<string, any>;
};
/** File field value with metadata, source, dimensions, and optional crop coordinates. @keywords file value metadata crop thumbnail */
export type FieldFileValue = {
    /** Unique item identifier. */
    id?: string | number;
    /** File or image source string (URL, data URL, or base64). */
    value?: string;
    /** File name. */
    name?: string;
    /** File MIME type. */
    type?: string;
    /** File size in bytes. */
    size?: number;
    /** Image or media width in pixels. */
    width?: number;
    /** Image or media height in pixels. */
    height?: number;
    /** Last modified timestamp. */
    lastModified?: number;
    /** Crop coordinates [top, right, bottom, left]. */
    crop?: CropAreaCoordinator;
    /** Thumbnail image source (URL, data URL, or base64). */
    thumbnail?: string;
    /** Raw File instance. */
    file?: File;
};
/** Emitted events for field value handling. @keywords emits field value input change focus blur */
export type FieldValueEmits<T = any> = {
    /** Input event while typing. */
    input: [event: InputEvent | Event, value: FieldValidationItem<T>];
    /** Lightweight input emit without DOM event. */
    inputLite: [value: FieldValidationItem<T>];
    /** Committed value (blur/confirm). */
    change: [event: InputEvent | Event, value: FieldValidationItem<T>];
    /** Lightweight change emit without DOM event. */
    changeLite: [value: FieldValidationItem<T>];
    /** Focus event. */
    focus: [event: FocusEvent];
    /** Blur event. */
    blur: [event: FocusEvent];
};
/** Emitted events for field components. @keywords emits basic field */
export type FieldBasicEmits<T = any> = ModelEmits<T> & FieldValueEmits<T>;
/** Exposed properties for basic field functionality. @keywords expose basic field value methods */
export type FieldBasicExpose<T = string> = {
    /** Reactive value ref. */
    value: Ref<T>;
    /** Returns the current value. */
    getValue: () => T | undefined;
    /** Sets the value. */
    setValue: (value: any) => void;
    /** Clears the value. */
    clear: () => void;
    /** Checks whether the field was changed. */
    isChanged: () => boolean;
    /** Checks the field validity and returns status. */
    checkValidity: () => boolean;
    /** Returns validation message. */
    getValidationMessage: () => string;
    /** Moves keyboard focus to the field element. */
    toFocus: () => void;
};
/** Properties describing the value and its handling. @keywords value props placeholder multiple detail */
export type FieldValueProps<Value = any> = ModelProps<Value> & {
    /** Placeholder text shown when value is empty. */
    placeholder?: string;
    /** Multiple selection/value mode. */
    multiple?: boolean;
    /** Maximum allowed length for value. */
    maxlength?: NumberOrString;
    /** Controlled value (without v-model). */
    value?: Value;
    /** Additional event details. */
    detail?: Record<string, any> | undefined;
};
/** Basic HTML input attributes without value-length specifics. @keywords basic input props HTML */
export type FieldBasicProps<Value = any> = Omit<FieldValueProps<Value>, 'multiple' | 'maxlength'> & {
    /** Input type. */
    type?: 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
    /** Input name attribute. */
    name?: string;
    /** Input id attribute. */
    id?: string | number;
    /** Required flag. */
    required?: boolean;
    /** Readonly state. */
    readonly?: boolean;
    /** Disabled state. */
    disabled?: boolean;
    /** Autofocus flag. */
    autofocus?: boolean;
    /** Tab index order. */
    tabindex?: number;
    /** Form id this input belongs to. */
    form?: string;
    /** Validation error text or map of texts. */
    validationCode?: FieldValidityCode;
    /** Standard validation message (overrides default). */
    validationMessage?: string;
    /** Match config to compare with another field. */
    match?: FieldMatch;
    /** Additional attributes for the input element. */
    inputAttrs?: ConstrBind<Record<string, any>>;
};
/** Numeric stepping and range constraints. @keywords step min max numeric range */
export type FieldStepProps = {
    /** Step size for numeric inputs. */
    step?: NumberOrString;
    /** Minimum value. */
    min?: NumberOrString;
    /** Maximum value. */
    max?: NumberOrString;
};
/** Input arrow controls (for type="number"). @keywords arrow stepper number input */
export type FieldArrowProps = {
    /** Arrow type. */
    arrow?: 'auto' | 'carousel' | 'stepper' | 'none';
    /** Step size for input arrows (type="number" only). */
    arrowStep?: NumberOrString;
    /** Arrow alignment. */
    arrowAlign?: 'center' | 'right' | 'left';
};
/** Text length constraints (characters, items). @keywords length minlength maxlength */
export type FieldLengthProps = {
    /** Minimum length. */
    minlength?: NumberOrString;
    /** Maximum length. */
    maxlength?: NumberOrString;
};
/** Validation pattern attribute. @keywords pattern validation regexp */
export type FieldPatternProps = {
    /** Validation pattern (regexp). */
    pattern?: string;
};
/** UX input control attributes. @keywords ux autocomplete autocapitalize inputmode spellcheck */
export type FieldUxProps = {
    /** Autocomplete hint. */
    autocomplete?: string;
    /** Auto capitalization mode. */
    autocapitalize?: 'off' | 'none' | 'sentences' | 'words' | 'characters' | string;
    /** Input mode hint (virtual keyboard). */
    inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string;
    /** Enter key hint. */
    enterKeyHint?: 'enter' | 'done' | 'go' | 'next' | 'previous' | 'search' | 'send' | string;
    /** Spellcheck flag. */
    spellcheck?: boolean | 'true' | 'false';
    /** Autocorrect mode (iOS/Safari). */
    autocorrect?: 'on' | 'off' | string;
};
/** Composite props for standard textual/numeric inputs. @keywords input props composite text numeric */
export type FieldInputProps<Value = any> = FieldBasicProps<Value> & FieldStepProps & FieldArrowProps & FieldLengthProps & FieldPatternProps & FieldUxProps & {
    /** Datalist id reference. */
    list?: string;
    /** Icon name for password visibility. */
    iconVisibility?: string;
    /** Icon name for password hidden state. */
    iconVisibilityOff?: string;
};
/** Props for phone field elements. @keywords phone input props autocomplete */
export type FieldInputPhoneProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & FieldPatternProps & {
    /** Autocomplete hint. */
    autocomplete?: string;
};
/** Props for social field elements (type="social"). @keywords social input props */
export type FieldInputSocialProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & {
    /** Autocomplete hint. */
    autocomplete?: string;
};
/** Props for file input elements (type="file"). @keywords file input props accept capture size */
export type FieldInputFileProps<Value = FieldFileValue> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** Multiple files selection flag. */
    multiple?: boolean;
    /** Accept file types list (MIME, extensions). */
    accept?: string;
    /** Capture mode for media input (mobile). */
    capture?: string | boolean;
    /** Maximum file size in bytes. */
    maxFileSize?: number;
};
/** Props for checkbox & radio inputs (excluding type field). @keywords checkbox radio input props indeterminate */
export type FieldInputCheckProps<Value = boolean> = Omit<FieldBasicProps<Value>, 'type'> & FieldUxProps & {
    /** Target value for checkbox or radio when checked. */
    valueVariant?: NumberOrStringOrBoolean;
    /** Target value when unchecked. */
    valueVariantHide?: NumberOrStringOrBoolean;
    /** Indeterminate visual state (checkbox only). */
    indeterminate?: boolean;
};
/** Props for textarea elements with sizing & wrapping. @keywords textarea props rows cols wrap fieldSizing */
export type FieldTextareaProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & FieldLengthProps & FieldUxProps & {
    /** Number of visible text lines. */
    rows?: NumberOrString;
    /** Number of visible columns. */
    cols?: NumberOrString;
    /** Text wrapping mode. */
    wrap?: 'soft' | 'hard' | 'off' | string;
    /** Automatic field sizing mode (CSS field-sizing). */
    fieldSizing?: 'content' | 'fixed' | string;
};
/** Props for select elements (single & multiple). @keywords select props option multiple selectionStyle */
export type FieldSelectProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & Omit<FieldStepProps, 'min' | 'step'> & FieldArrowProps & FieldUxProps & {
    /** Selected item option. */
    option?: ListRecord | (() => ListRecord);
    /** Multiple selection mode. */
    multiple?: boolean;
    /** Selection style. */
    selectionStyle?: ListItemPropsBasic['selectionStyle'] | 'auto';
};
/** Simplified properties for lightweight select component. @keywords select lite props simplified */
export type FieldSelectLiteProps<Value = any> = Omit<FieldSelectProps<Value>, 'placeholder' | 'validationMessage' | 'validationCode' | 'arrow' | 'arrowAlign' | 'arrowStep'>;
/** Props for slider input elements (excluding type field). @keywords slider input props multiple range */
export type FieldSliderProps<Value = any> = Omit<FieldBasicProps<Value>, 'type' | 'match'> & FieldStepProps & {
    /** Range selection mode with two thumbs. */
    multiple?: boolean;
};
/** All possible field properties combined. @keywords all props field combined */
export type FieldAllProps<Value = any> = FieldInputProps<Value> & FieldInputFileProps<Value> & FieldInputCheckProps<Value> & FieldTextareaProps<Value> & FieldSelectProps<Value> & FieldSliderProps<Value>;
/** Access to the field dependencies required by FieldValidationInclude. @keywords validation getter dependencies */
export interface FieldValidationGetter {
    (name: 'attributes'): FieldAttributesInclude;
    (name: 'change'): FieldChangeInclude;
    (name: 'code'): FieldCodeInclude;
    (name: 'value'): FieldValueInclude;
}
/** Access to the field dependencies required by FieldEventInclude. @keywords event getter dependencies */
export interface FieldEventGetter {
    (name: 'change'): FieldChangeInclude;
    (name: 'validation'): FieldValidationInclude;
    (name: 'value'): FieldValueInclude;
}
/** Access to the field dependencies required by FieldFormInclude. @keywords form getter dependencies */
export interface FieldFormGetter {
    (name: 'validation'): FieldValidationInclude;
    (name: 'value'): FieldValueInclude;
}