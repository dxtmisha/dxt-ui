// md5:1d9cf140e672aaf2c3f435f8029dd719 true
import type { NumberOrString } from '@dxtmisha/functional';
type PricingCardPropsToken = {
    featured?: boolean;
    align?: 'start' | 'center';
};
/** Basic properties of the PricingCard component. @keywords PricingCard props basic component */
export type PricingCardPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Price extends PricePropsBasic = PricePropsBasic> = ActionsPropsInclude<Actions> & BadgePropsInclude<Badge> & PricePropsInclude<Price> & DescriptionProps & LabelProps & SkeletonPropsInclude & TextNotIncludedPropsInclude & {
    /** Plan features. @keywords features plan */
    features?: PricingCardFeatureValue[];
    /** Billing period after price, e.g. "/ month". @keywords period billing */
    period?: NumberOrString;
    /** Icon for included feature. @keywords icon included */
    iconIncluded?: IconValue<Icon>;
    /** Icon for excluded feature. @keywords icon excluded */
    iconExcluded?: IconValue<Icon>;
    /** Root element HTML tag. @keywords root tag */
    tag?: string;
    /** Plan name HTML tag. @keywords header tag */
    tagHeader?: string;
};
/** Incoming PricingCard properties. @keywords PricingCard props */
export type PricingCardProps = PricingCardPropsBasic & PricingCardPropsToken;
/** Default values for PricingCard properties. @keywords PricingCard defaults */
export declare const defaultsPricingCard: {
    align: string;
    iconIncluded: string;
    iconExcluded: string;
    tag: string;
    tagHeader: string;
};