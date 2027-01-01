// md5:bab64da20cb9632d16c5729bde5d6747 true
import type { NumberOrString } from '@dxtmisha/functional';

/** Slot data for ProductCard. @keywords product card slot data */
export type ProductCardSlotData = {
    /** Product name */
    label?: NumberOrString;
    /** Brand or category */
    brand?: string;
    /** Current price */
    price?: NumberOrString;
    /** Price before discount */
    priceOld?: NumberOrString;
    /** Currency code */
    currency?: string;
    /** Rating value */
    rating?: NumberOrString;
    /** Number of reviews */
    ratingCount?: NumberOrString;
    /** Availability text */
    stock?: string;
    /** Whether product is unavailable */
    unavailable: boolean;
};