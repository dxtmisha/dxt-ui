// md5:0e12cbd7618ad2ff38dfedfadf64078c true
export type MaskPropsToken = {
    visible?: boolean;
    visiblePartly?: boolean;
    align?: 'center' | 'left' | 'right';
    dir?: 'ltr' | 'rtl';
};
/** Basic properties for Mask @keywords mask props formatting validation */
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
    /** Validation pattern */
    pattern?: FieldPatternItemOrFunction;
    /** Additional check function */
    check?: FieldPatternItemOrFunction;
    /** Fraction part settings */
    fraction?: MaskFractionItem;
    /** Mask type */
    type?: MaskTypeItem;
    /** Representation view */
    view?: string;
    /** Additional input element attributes */
    inputAttrs?: Partial<HTMLInputElement>;
    /** Representation language */
    language?: string;
};
export type MaskProps = MaskPropsBasic & MaskPropsToken;
/** Default property values for Mask @keywords mask defaults */
export declare const defaultsMask: {
    visible: boolean;
    special: string;
    match: RegExp;
    type: string;
    groupSave: boolean;
    view: string;
};