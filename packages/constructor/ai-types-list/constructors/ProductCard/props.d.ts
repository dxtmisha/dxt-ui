// md5:663348adb1ee3d580597067c516f39d0 true
/** Design token properties for ProductCard. @keywords product-card token horizontal stretched unavailable */
type ProductCardPropsToken = {
    horizontal?: boolean;
    stretched?: boolean;
    unavailable?: boolean;
};
/** Basic properties of the ProductCard component. @keywords product-card props basic component card */
export type ProductCardPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, CardMedia extends CardMediaPropsBasic = CardMediaPropsBasic, Price extends PricePropsBasic = PricePropsBasic, Rating extends RatingPropsBasic = RatingPropsBasic> = ActionsPropsInclude<Actions> & CardMediaPropsInclude<CardMedia> & PricePropsInclude<Price> & RatingPropsInclude<Rating> & SchemaPropsInclude & DescriptionProps & EventClickProps & LabelProps & SkeletonPropsInclude & TextUnavailablePropsInclude & {
    /** Brand or category above the title. */
    brand?: string;
    /** Availability text. */
    stock?: string;
    /** Hides the brand. */
    brandHide?: boolean;
    /** Hides the rating. */
    ratingHide?: boolean;
    /** Hides the availability text. */
    stockHide?: boolean;
    /** HTML tag of the root element. */
    tag?: string;
    /** HTML tag of the title. */
    titleTag?: string;
};
/** Incoming properties of ProductCard. @keywords product-card props incoming */
export type ProductCardProps = ProductCardPropsBasic & ProductCardPropsToken;
/** Default values for ProductCard properties. @keywords product-card defaults */
export declare const defaultsProductCard: {
    tag: string;
    titleTag: string;
};