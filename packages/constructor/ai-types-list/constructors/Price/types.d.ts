// md5:c1cd858cc4a824d25cda437de48a4294 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type PriceComponents = FormattedNumberComponentInclude;
export type PriceEmits = {};
export interface PriceExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Slot props for price. @keywords price slots */
export interface PriceSlots {
    /** Content before price. @keywords prefix */
    prefix?(props: PriceSlotData): any;
    /** Replace current price. @keywords value */
    value?(props: PriceSlotData): any;
    /** Replace old price. @keywords old */
    old?(props: PriceSlotData): any;
    /** Replace discount. @keywords discount */
    discount?(props: PriceSlotData): any;
    /** Content after price. @keywords suffix */
    suffix?(props: PriceSlotData): any;
    /** Additional trailing content. @keywords default */
    default?(props: PriceSlotData): any;
}
/** Class names for price elements. @keywords classes */
export type PriceClasses = {
    /** Root element. @keywords main */
    main: ConstrClass;
    prefix: string;
    value: string;
    old: string;
    discount: string;
    suffix: string;
};