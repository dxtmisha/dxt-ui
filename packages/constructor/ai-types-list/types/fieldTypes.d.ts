// md5:bda50735301c1b93400bdd2dec5cd2da true
import type { Ref } from 'vue';
import type { ConstrBind, ListRecord, NumberOrString, NumberOrStringOrBoolean } from '@dxtmisha/functional';
/** Supported field types. @keywords field type input types */
export type FieldType = 'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio';
/** Base input or textarea element. @keywords DOM input textarea */
export type FieldElementDom = HTMLInputElement | HTMLTextAreaElement;
/** Any supported field element (native, wrapper, record). @keywords field element input */
export type FieldElementInput = FieldElementDom | HTMLElement | Record<string, any> | undefined;
/** Map validity flags to custom messages. @keywords validity validation message */
export type FieldValidityCodeItem = {
    [K in keyof ValidityState]?: string;
};
/** Global validation message or map. @keywords validity message */
export type FieldValidityCode = string | FieldValidityCodeItem;
/** Single mask fragment metadata. @keywords mask fragment */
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
/** Masks data split by groups. @keywords masks groups */
export type FieldMasks = Record<string, FieldMaskItem>;
/** Partial input element for pattern. @keywords pattern input element */
export type FieldPatternElement = Partial<HTMLInputElement>;
/** Pattern string or element. @keywords pattern */
export type FieldPatternItem = string | FieldPatternElement;
/** Pattern or factory function. @keywords pattern factory */
export type FieldPatternItemOrFunction = FieldPatternItem | ((item?: FieldMasks) => FieldPatternItem);
/** Named pattern list. @keywords pattern list */
export type FieldPatternList = Record<string, FieldPatternItemOrFunction>;
/** Match config object. @keywords match validation */
export type FieldMatchItem = {
    /** Target name or element. */
    name?: string | HTMLInputElement;
    /** Custom validation message. */
    validationMessage?: string;
};
/** Match definition (string, element, or object). @keywords match */
export type FieldMatch = string | HTMLInputElement | FieldMatchItem;
/** Default validation group name. @keywords validation group default */
export declare const FIELD_GROUP_DEFAULT = "check";
/** Base data for validation check. @keywords validation check */
export type FieldCheckMain = {
    /** Group key. */
    group?: string;
    /** Related input element. */
    input?: FieldElementDom;
    /** Pattern used. */
    pattern?: FieldPatternItemOrFunction;
};
/** Check item interface. @keywords validation check item */
export type FieldCheckItem<Value = any> = FieldCheckMain & {
    /** Run validation for value. */
    check(value: Value): FieldValidationItem<Value>;
};
/** Map of check items. @keywords validation check list */
export type FieldCheckList = Record<string, FieldCheckItem>;
/** List of input check classes. @keywords input check list */
export type FieldInputCheckListInclude = Record<string, FieldInputCheckInclude>;
/** Single validation result. @keywords validation result */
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
/** File field value structure with metadata, source, dimensions, and optional crop coordinates. @keywords file value metadata crop */
export type FieldFileValue = {
    /** Unique item identifier. */
    id?: string | number;
    /** File or image source (URL, data URL, or base64). */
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
    /** Thumbnail source (URL, data URL, or base64). */
    thumbnail?: string;
    /** Raw File instance. */
    file?: File;
};
/** Emitted events for field value handling. @keywords emits field value events */
export type FieldValueEmits<T = any> = {
    /** Emitted on input (every change). */
    input: [
        event: InputEvent | Event,
        value: FieldValidationItem<T>
    ];
    /** Lightweight input emit without DOM event. */
    inputLite: [
        value: FieldValidationItem<T>
    ];
    /** Emitted when value is committed (blur/confirm). */
    change: [
        event: InputEvent | Event,
        value: FieldValidationItem<T>
    ];
    /** Lightweight change emit without DOM event. */
    changeLite: [
        value: FieldValidationItem<T>
    ];
    /** Emitted when field receives focus. */
    focus: [
        event: FocusEvent
    ];
    /** Emitted when field loses focus. */
    blur: [
        event: FocusEvent
    ];
};
/** Emitted events for field components. @keywords emits field events */
export type FieldBasicEmits<T = any> = ModelEmits<T> & FieldValueEmits<T>;
/** Exposed properties for basic field functionality. @keywords expose field API */
export type FieldBasicExpose<T = string> = {
    value: Ref<T>;
    /** Returns current value. */
    getValue: () => T | undefined;
    /** Sets value. */
    setValue: (value: any) => void;
    /** Clears value. */
    clear: () => void;
    /** Checks whether field was changed. */
    isChanged: () => boolean;
    /** Checks field validity and returns status. */
    checkValidity: () => boolean;
    /** Returns validation message. */
    getValidationMessage: () => string;
    /** Moves focus to field element. */
    toFocus: () => void;
};
/** Properties describing value and its handling. @keywords value props */
export type FieldValueProps<Value = any> = ModelProps<Value> & {
    /** Placeholder text shown when empty. */
    placeholder?: string;
    /** Multiple selection/value mode. */
    multiple?: boolean;
    /** Maximum allowed length. */
    maxlength?: NumberOrString;
    /** Controlled value (without v-model). */
    value?: Value;
    /** Additional event details. */
    detail?: Record<string, any> | undefined;
};
/** Basic HTML input attributes without value-length specifics. @keywords basic input props */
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
    /** Validation error text or map. */
    validationCode?: FieldValidityCode;
    /** Standard validation message (overrides default). */
    validationMessage?: string;
    /** Match config to compare with another field. */
    match?: FieldMatch;
    /** Additional attributes for input element. */
    inputAttrs?: ConstrBind<Record<string, any>>;
};
/** Numeric stepping and range constraints. @keywords step range */
export type FieldStepProps = {
    /** Step size for numeric inputs. */
    step?: NumberOrString;
    /** Minimum value. */
    min?: NumberOrString;
    /** Maximum value. */
    max?: NumberOrString;
};
/** Input arrow controls (type="number"). @keywords arrow controls */
export type FieldArrowProps = {
    /** Arrow type. */
    arrow?: 'auto' | 'carousel' | 'stepper' | 'none';
    /** Step size for input arrows (type="number" only). */
    arrowStep?: NumberOrString;
    /** Arrow alignment. */
    arrowAlign?: 'center' | 'right' | 'left';
};
/** Text length constraints. @keywords length min max */
export type FieldLengthProps = {
    /** Minimum length. */
    minlength?: NumberOrString;
    /** Maximum length. */
    maxlength?: NumberOrString;
};
/** Validation pattern attribute. @keywords pattern validation */
export type FieldPatternProps = {
    /** Validation pattern (regexp). */
    pattern?: string;
};
/** UX input control attributes. @keywords ux autocomplete */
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
/** Composite props for standard textual/numeric inputs. @keywords input props */
export type FieldInputProps<Value = any> = FieldBasicProps<Value> & FieldStepProps & FieldArrowProps & FieldLengthProps & FieldPatternProps & FieldUxProps & {
    /** Datalist id reference. */
    list?: string;
    /** Icon name for password visibility. */
    iconVisibility?: string;
    /** Icon name for hidden password. */
    iconVisibilityOff?: string;
};
/** Props for phone input elements. @keywords phone input props */
export type FieldInputPhoneProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & FieldPatternProps & {
    /** Autocomplete hint. */
    autocomplete?: string;
};
/** Props for social field elements (type="social"). @keywords social input props */
export type FieldInputSocialProps = Omit<FieldBasicProps<string>, 'match' | 'pattern'> & {
    /** Autocomplete hint. */
    autocomplete?: string;
};
/** Props for file input elements (type="file"). @keywords file input props */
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
/** Props for checkbox & radio inputs (excluding type). @keywords checkbox radio props */
export type FieldInputCheckProps<Value = boolean> = Omit<FieldBasicProps<Value>, 'type'> & FieldUxProps & {
    /** Target value for checkbox/radio when checked. */
    valueVariant?: NumberOrStringOrBoolean;
    /** Target value when unchecked. */
    valueVariantHide?: NumberOrStringOrBoolean;
    /** Indeterminate visual state (checkbox only). */
    indeterminate?: boolean;
};
/** Props for textarea elements with sizing & wrapping. @keywords textarea props */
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
/** Props for select elements (single & multiple). @keywords select props */
export type FieldSelectProps<Value = any> = Omit<FieldBasicProps<Value>, 'type'> & Omit<FieldStepProps, 'min' | 'step'> & FieldArrowProps & FieldUxProps & {
    /** Selected item option. */
    option?: ListRecord;
    /** Multiple selection mode. */
    multiple?: boolean;
    /** Selection style. */
    selectionStyle?: ListItemPropsBasic['selectionStyle'] | 'auto';
};
/** Simplified properties for lightweight select component. @keywords select lite props */
export type FieldSelectLiteProps<Value = any> = Omit<FieldSelectProps<Value>, 'placeholder' | 'validationMessage' | 'validationCode' | 'arrow' | 'arrowAlign' | 'arrowStep'>;
/** Props for slider input elements (excluding type). @keywords slider props */
export type FieldSliderProps<Value = any> = Omit<FieldBasicProps<Value>, 'type' | 'match'> & FieldStepProps & {
    /** Range selection mode with two thumbs. */
    multiple?: boolean;
};
/** All possible field properties combined. @keywords all field props */
export type FieldAllProps<Value = any> = FieldInputProps<Value> & FieldInputFileProps<Value> & FieldInputCheckProps<Value> & FieldTextareaProps<Value> & FieldSelectProps<Value> & FieldSliderProps<Value>;