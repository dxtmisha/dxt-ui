// md5:6b0dfd4c837fd97136f3ba6abfd565f7 true
import type { ConstrBind, GeoDate } from '@dxtmisha/functional';
export type MaskTypeItem = GeoDate | 'text' | 'number' | 'number-format' | 'currency';
export type MaskElementInput = HTMLInputElement | undefined;
export type MaskMatchItem = RegExp | string;
export type MaskFractionItem = string | boolean | number;
/** Configuration for a special mask element. @keywords mask special element config */
export type MaskSpecialItem = {
    /** Default value. */
    defaultValue?: string;
    /** Whether the element is flexible. */
    rubber?: boolean;
    /** Characters used for transition. */
    transitionChar?: string | string[];
    /** Minimum length. */
    minLength?: number;
    /** Maximum length. */
    maxLength?: number;
    /** Matching rule. */
    match?: MaskMatchItem;
    /** Validation pattern. */
    pattern?: FieldPatternItemOrFunction;
    /** View representation. */
    view?: string;
};
/** Position and character of a special mask element. @keywords mask special info index key char */
export type MaskSpecialInfo = {
    /** Element index. */
    index: number;
    /** Element key. */
    key: number;
    /** Element character. */
    char: string;
};
export type MaskSpecialList = Record<string, MaskSpecialItem>;
export type MaskSpecialProp = string | string[] | MaskSpecialList;
/** Rendered mask view item. @keywords mask view item css class value */
export type MaskViewItem = {
    /** CSS class name. */
    className: string;
    /** Mask character value. */
    value: string;
};
export type MaskViewList = MaskViewItem[];
export type MaskList = string | string[];
export type MaskEventData = FieldValidationItem;
/** Selection state within a mask input. @keywords mask selection input target start end length */
export type MaskEventSelection = {
    /** Target input element. */
    target: HTMLInputElement;
    /** Selection start position. */
    start: number;
    /** Selection end position. */
    end: number;
    /** Selection length. */
    length: number;
};
export type MaskComponentInclude = {
    mask?: object;
};
/** Props for mask-enabled components. @keywords mask props include value name currency fraction */
export type MaskPropsInclude<Mask extends MaskPropsBasic = MaskPropsBasic> = ModelProps & {
    /** Field name. */
    name?: string;
    /** Controlled value without v-model. */
    value?: string;
    /** Mask value or attributes. */
    mask?: string | ConstrBind<Mask>;
    /** Whether the mask is visible. */
    maskVisible?: boolean;
    /** Whether to disable the mask. */
    maskNone?: boolean;
    /** Currency code. */
    currency?: string;
    /** Whether to hide the currency symbol. */
    currencyHide?: boolean;
    /** Fraction part of the mask. */
    fraction?: MaskFractionItem;
    /** Whether only full values are allowed. */
    fullOnly?: boolean;
    /** Representation language. */
    language?: string;
    /** Additional mask attributes. */
    maskAttrs?: ConstrBind<Mask>;
};
/** Special character used to delete mask elements. @keywords mask delete char special */
export declare const MASK_CHAR_DELETE = "~";
/** Default placeholder character for mask display. @keywords mask view default placeholder */
export declare const MASK_VIEW_DEFAULT = "_";