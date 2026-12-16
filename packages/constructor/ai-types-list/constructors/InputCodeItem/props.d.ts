// md5:85b726873b199b294ad5d1ade03b82bf true
import type { NumberOrString } from '@dxtmisha/functional';
/** Generated cell state modifiers */
type InputCodeItemPropsToken = {
    disabled?: boolean;
    success?: boolean;
    error?: boolean;
    hide?: boolean;
};
/** Input, navigation, and accessible label options @keywords input, code, item, navigation */
export type InputCodeItemPropsBasic = TextSymbolPropsInclude & SkeletonPropsInclude & {
    /** Enables focus movement */
    move?: boolean;
    /** Input field name */
    name?: string;
    /** Item index */
    index?: NumberOrString;
    /** Autocomplete mode */
    autocomplete?: string;
    /** RegExp for input verification */
    match?: RegExp;
    /** Virtual keyboard mode */
    inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string;
    /** Placeholder text */
    placeholder?: string;
    /** Tab index for keyboard navigation */
    tabindex?: number | string;
};
/** Incoming properties for InputCodeItem @keywords input, code, item, props */
export type InputCodeItemProps = InputCodeItemPropsBasic & InputCodeItemPropsToken;
/** Default property values for InputCodeItem @keywords input, code, defaults */
export declare const defaultsInputCodeItem: {
    autocomplete: string;
    move: boolean;
    name: string;
    match: RegExp;
    inputMode: string;
    placeholder: string;
};