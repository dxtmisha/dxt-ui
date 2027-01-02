// md5:1039e38b20da004fd285218debc4657a true
/** Available alignment options for pricing card content. @keywords pricing card align options */
export declare const propsValues: {
    align: string[];
};
type PropsToken = {
    featured?: boolean;
    align?: 'start' | 'center';
};
/** Incoming properties for the pricing card component. @keywords pricing card props properties */
export type PricingCardProps = PricingCardPropsBasic<ActionsProps, BadgeProps, IconProps, PriceProps> & PropsToken;
/** Default property values for the pricing card component. @keywords pricing card defaults */
export declare const defaults: Record<never, never>;