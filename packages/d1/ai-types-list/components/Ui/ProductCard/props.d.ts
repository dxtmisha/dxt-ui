// md5:c94e6d29e0de78abe6de1bda7f810f7f true
import { type ProductCardPropsBasic } from '@dxtmisha/constructor/ProductCard';
export declare const propsValues: {};
type PropsToken = {
    horizontal?: boolean;
    stretched?: boolean;
    unavailable?: boolean;
};
/** Incoming properties for ProductCard component. @keywords product card props properties */
export type ProductCardProps = ProductCardPropsBasic<ActionsProps, CardMediaProps, PriceProps, RatingProps> & PropsToken;
/** Default values for ProductCard props. @keywords defaults product card */
export declare const defaults: Record<never, never>;