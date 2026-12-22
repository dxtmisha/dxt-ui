// md5:0298edb86e7881693625afe4f7ce8cea true
import type { ConstrBind } from '@dxtmisha/functional';
type MaskPropsToken = {
    visible?: boolean;
    visiblePartly?: boolean;
    align?: 'center' | 'left' | 'right';
    dir?: 'ltr' | 'rtl';
};
/** Basic Mask properties. @keywords mask, props, input, form */
export type MaskPropsBasic = {
    /** Field name. */
    name?: string;
    /** Current value. */
    value?: string | number;
    /** Default value. */
    valueDefault?: string | number;
    /** Currency code. */
    currency?: string;
    /** Hide currency symbol. */
    currencyHide?: boolean;
    /** Allow only full values. */
    fullOnly?: boolean;
    /** Mask string or list of masks. */
    mask?: MaskList;
    /** Special mask properties. */
    special?: MaskSpecialProp;
    /** Matching rules. */
    match?: MaskMatchItem;
    /** Save group. */
    groupSave?: boolean;
    /** Validation pattern. */
    pattern?: FieldPatternItemOrFunction;
    /** Additional check function. */
    check?: FieldPatternItemOrFunction;
    /** Fraction part settings. */
    fraction?: MaskFractionItem;
    /** Mask type. */
    type?: MaskTypeItem;
    /** View representation. */
    view?: string;
    /** Additional input attributes. */
    inputAttrs?: ConstrBind<Partial<HTMLInputElement>>;
    /** Representation language. */
    language?: string;
};
/** Incoming Mask properties. @keywords mask, props */
export type MaskProps = MaskPropsBasic & MaskPropsToken;
/** Default Mask property values. @keywords mask, defaults */
export declare const defaultsMask: {
    visible: boolean;
    special: string;
    match: RegExp;
    type: string;
    groupSave: boolean;
    view: string;
};