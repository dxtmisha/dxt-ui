// md5:995a6a875e4d45fdfc370997d2c00fa9 true
import type { ConstrBind, GeoDate } from '@dxtmisha/functional';
/** Supported mask input types. @keywords mask type input */
export type MaskTypeItem = GeoDate | 'text' | 'number' | 'number-format' | 'currency';
/** Masked input element reference. @keywords mask input element */
export type MaskElementInput = HTMLInputElement | undefined;
/** Mask matching rule: regex or literal string. @keywords mask match regex */
export type MaskMatchItem = RegExp | string;
/** Fraction configuration value. @keywords mask fraction */
export type MaskFractionItem = string | boolean | number;
/** Configuration of a single special mask item. @keywords mask special item config */
export type MaskSpecialItem = {
    /** Default value used when empty. */
    defaultValue?: string;
    /** Whether the item allows variable-length ("rubber") input. */
    rubber?: boolean;
    /** Character(s) that trigger transition to the next item. */
    transitionChar?: string | string[];
    /** Minimum accepted length. */
    minLength?: number;
    /** Maximum accepted length. */
    maxLength?: number;
    /** Matching rule for the item. */
    match?: MaskMatchItem;
    /** Validation pattern for the item. */
    pattern?: FieldPatternItemOrFunction;
    /** Display representation of the item. */
    view?: string;
};
/** Resolved position and metadata of a special mask item. @keywords mask special info index */
export type MaskSpecialInfo = {
    index: number;
    key: number;
    char: string;
};
/** Map of special mask items keyed by name. @keywords mask special list map */
export type MaskSpecialList = Record<string, MaskSpecialItem>;
/** Accepted forms for defining special mask items. @keywords mask special prop */
export type MaskSpecialProp = string | string[] | MaskSpecialList;
/** Single rendered mask cell with class and character value. @keywords mask view item cell */
export type MaskViewItem = {
    className: string;
    value: string;
};
/** Ordered list of rendered mask cells. @keywords mask view list */
export type MaskViewList = MaskViewItem[];
/** Mask definition: single or multiple patterns. @keywords mask list pattern */
export type MaskList = string | string[];
/** Validation result payload emitted by mask events. @keywords mask event data validation */
export type MaskEventData = FieldValidationItem;
/** Snapshot of the input selection range during masking. @keywords mask selection range cursor */
export type MaskEventSelection = {
    target: HTMLInputElement;
    start: number;
    end: number;
    length: number;
};
/** Mixin allowing a component to accept mask configuration. @keywords mask component include */
export type MaskComponentInclude = {
    /** Mask component configuration. */
    mask?: object;
};
/** Mixin exposing controlled value, mask and currency properties. @keywords mask props include v-model currency */
export type MaskPropsInclude<Mask extends MaskPropsBasic = MaskPropsBasic> = ModelProps & {
    name?: string;
    /** Controlled value (without v-model). */
    value?: string;
    /** Mask name, pattern or bound configuration. */
    mask?: string | ConstrBind<Mask>;
    /** Whether the mask is shown. */
    maskVisible?: boolean;
    /** Whether the mask behavior is disabled. */
    maskNone?: boolean;
    /** Currency code for currency masks. */
    currency?: string;
    /** Whether the currency symbol is hidden. */
    currencyHide?: boolean;
    /** Fraction part configuration. */
    fraction?: MaskFractionItem;
    /** Language used for mask rendering. */
    language?: string;
    /** Additional attributes forwarded to the mask. */
    maskAttrs?: ConstrBind<Mask>;
};
/** Special character that marks an item for deletion. @keywords mask delete char constant */
export declare const MASK_CHAR_DELETE = "~";
/** Default placeholder character shown for empty mask cells. @keywords mask view placeholder constant */
export declare const MASK_VIEW_DEFAULT = "_";