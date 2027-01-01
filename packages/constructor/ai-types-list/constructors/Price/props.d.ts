// md5:cf2a42e560b27086cea9b390c425beb3 true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
type PricePropsToken = {
    vertical?: boolean;
    adaptive?: 'full' | 'oldBelowAlways';
    container?: boolean;
};
/** Basic properties of the Price component @keywords price props basic component value currency */
export type PricePropsBasic<FormattedNumber extends FormattedNumberPropsBasic = FormattedNumberPropsBasic> = FormattedNumberPropsInclude<FormattedNumber> & SchemaPropsInclude & SkeletonPropsInclude & TextPriceOldPropsInclude & {
    /** Current price value */
    value?: NumberOrString;
    /** Price before discount, shown only if higher than current price */
    valueOld?: NumberOrString;
    /** Currency code */
    currency?: string;
    /** Language for formatting */
    language?: string;
    /** Text before the price, e.g. "from" */
    prefix?: string;
    /** Text after the price, e.g. "/ month" */
    suffix?: string;
    /** Hides the discount */
    discountHide?: boolean;
    /** Additional attributes for the old price */
    valueOldAttrs?: ConstrBind<FormattedNumber>;
};
/** Incoming properties of the Price component @keywords price props incoming */
export type PriceProps = PricePropsBasic & PricePropsToken;
/** Default values for Price properties @keywords price defaults */
export declare const defaultsPrice: {
    adaptive: string;
};