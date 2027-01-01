// md5:08b161f8fac620bd1a3071496043ab10 true
export declare const propsValues: {
    adaptive: string[];
    container: string[];
};
type PropsToken = {
    vertical?: boolean;
    adaptive?: 'full' | 'oldBelowAlways' | 'oldBelowSm' | 'oldBelowMd' | 'oldBelowLg' | 'oldBelowXl' | 'oldBelow2xl';
    container?: 'oldBelowSm' | 'oldBelowMd' | 'oldBelowLg' | 'oldBelowXl' | 'oldBelow2xl';
};
/** Incoming price component properties, extending base price props with layout tokens. @keywords price props properties tokens */
export type PriceProps = PricePropsBasic<FormattedNumberProps> & PropsToken;
/** Default values for price component properties. @keywords price defaults */
export declare const defaults: Record<never, never>;
export {};