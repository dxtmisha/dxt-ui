// md5:f3605bd2c478abcc15ffcb11f0703d05 true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';

/** Data passed to the Price slots. @keywords price slot data value old discount currency */
export type PriceSlotData = {
    value?: NumberOrString;
    /** Price before the discount. @keywords price old original before discount */
    valueOld?: NumberOrString;
    currency?: string;
    discount?: number;
};

/** Component map for including the Price component. @keywords price component include map */
export type PriceComponentInclude = {
    price?: object;
};

/** Props used to include and configure the Price component. @keywords price props include configuration currency attrs */
export type PricePropsInclude<Price extends PricePropsBasic = PricePropsBasic> = {
    price?: NumberOrString;
    /** Price before the discount. @keywords price old original before discount */
    priceOld?: NumberOrString;
    currency?: string;
    priceAttrs?: ConstrBind<Price>;
};