// md5:9c08a1867924d3eb73b1500814f2c830 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components required by the pricing card. @keywords pricing card components include */
export type PricingCardComponents = ActionsComponentInclude & BadgeComponentInclude & IconComponentInclude & PriceComponentInclude;
/** Events emitted by the pricing card. @keywords pricing card events emits */
export type PricingCardEmits = ActionsEmitsInclude;
/** Exposed public API of the pricing card. @keywords pricing card expose api */
export interface PricingCardExpose extends ConstrExpose<HTMLElement, object> {
}
/** Slots available in the pricing card. @keywords pricing card slots */
export interface PricingCardSlots extends LabelAlternativeSlots, DescriptionSlots {
    /** Custom action buttons. @keywords actions buttons */
    actions?(): any;
    /** Extra content below the features. @keywords default content extra */
    default?(): any;
    /** Content of a single feature item. @keywords feature item text */
    feature?(props: PricingCardFeatureItem): any;
    /** Replaces the price content. @keywords price replace */
    price?(): any;
}
/** CSS class names used by the pricing card sub-elements. @keywords pricing card classes */
export type PricingCardClasses = {
    /** Root element classes. @keywords root main */
    main: ConstrClass;
    header: string;
    label: string;
    description: string;
    price: string;
    features: string;
    item: string;
    text: string;
    status: string;
    extra: string;
    actions: string;
};