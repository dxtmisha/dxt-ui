// md5:7e8a0b4ec6bd8ab8d2c2af4e5bfac1da true
import type { ConstrBind } from '@dxtmisha/functional';
export type MaskPropsToken = {
    visible?: boolean;
    visiblePartly?: boolean;
    align?: 'center' | 'left' | 'right';
    dir?: 'ltr' | 'rtl';
};
/** Basic properties for Mask @keywords mask, props, input */
export type MaskPropsBasic = {
    /** Field name */
    name?: string;
    /** Current value */
    value?: string | number;
    /** Default value */
    valueDefault?: string | number;
    /** Currency code */
    currency?: string;
    /** Whether to hide the currency symbol */
    currencyHide?: boolean;
    /** Whether only full values are allowed */
    fullOnly?: boolean;
    /** Mask string or list of masks */
    mask?: MaskList;
    /** Special mask properties */
    special?: MaskSpecialProp;
    /** Matching rules */
    match?: MaskMatchItem;
    /** Whether to save the group */
    groupSave?: boolean;
    /** Pattern for validation */
    pattern?: FieldPatternItemOrFunction;
    /** Function for additional validation */
    check?: FieldPatternItemOrFunction;
    /** Fraction part settings */
    fraction?: MaskFractionItem;
    /** Mask type */
    type?: MaskTypeItem;
    /** Representation view */
    view?: string;
    /** Additional attributes for the input element */
    inputAttrs?: ConstrBind<Partial<HTMLInputElement>>;
    /** Representation language */
    language?: string;
};
export type MaskProps = MaskPropsBasic & MaskPropsToken;
/** Default property values for Mask @keywords mask, defaults */
export declare const defaultsMask: {
    visible: boolean;
    special: string;
    match: RegExp;
    type: string;
    groupSave: boolean;
    view: string;
};