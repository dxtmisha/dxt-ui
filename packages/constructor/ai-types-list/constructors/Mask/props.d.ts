// md5:73b19318dea575c166dcb3cc75f707e6 true
import type { ConstrBind } from '@dxtmisha/functional';
type MaskPropsToken = {
    visible?: boolean;
    visiblePartly?: boolean;
    align?: 'center' | 'left' | 'right';
    dir?: 'ltr' | 'rtl';
};
/** Basic mask properties and state. @keywords mask props basic */
export type MaskPropsBasic = {
    /** Field name. @keywords name field */
    name?: string;
    /** Current value. @keywords value current */
    value?: string | number;
    /** Default value. @keywords default value */
    valueDefault?: string | number;
    /** Currency code. @keywords currency code */
    currency?: string;
    /** Whether to hide the currency symbol. @keywords currency hide */
    currencyHide?: boolean;
    /** Whether only full values are allowed. @keywords full only */
    fullOnly?: boolean;
    /** Mask string or list of masks. @keywords mask list */
    mask?: MaskList;
    /** Special mask properties. @keywords special mask */
    special?: MaskSpecialProp;
    /** Matching rules. @keywords match rules */
    match?: MaskMatchItem;
    /** Whether to save the group. @keywords group save */
    groupSave?: boolean;
    /** Pattern for validation. @keywords pattern validation */
    pattern?: FieldPatternItemOrFunction;
    /** Function for additional checking. @keywords check validation */
    check?: FieldPatternItemOrFunction;
    /** Fraction part settings. @keywords fraction */
    fraction?: MaskFractionItem;
    /** Mask type. @keywords type mask */
    type?: MaskTypeItem;
    /** Representation view. @keywords view representation */
    view?: string;
    /** Whether to disable the focus outline on the input element. @keywords outline none focus */
    outlineNone?: boolean;
    /** Additional attributes for the input element. @keywords input attrs attributes */
    inputAttrs?: ConstrBind<Partial<Omit<HTMLInputElement, 'form'> & {
        form?: string;
    }>>;
    /** Representation language. @keywords language */
    language?: string;
};
/** Type describing incoming mask properties. @keywords mask props incoming */
export type MaskProps = MaskPropsBasic & MaskPropsToken;
/** Default values for mask properties. @keywords defaults mask */
export declare const defaultsMask: {
    visible: boolean;
    special: string;
    match: RegExp;
    type: string;
    groupSave: boolean;
    view: string;
    outlineNone: boolean;
};