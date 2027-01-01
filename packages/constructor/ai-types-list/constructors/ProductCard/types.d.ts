// md5:7687ae306435bd43729cf5ddf0de74a5 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ProductCardComponents = ActionsComponentInclude & CardMediaComponentInclude & PriceComponentInclude & RatingComponentInclude;
export type ProductCardEmits = EventClickEmits & ActionsEmitsInclude & CardMediaEmitsInclude;
export interface ProductCardExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for the product card. @keywords product card slots props */
export interface ProductCardSlots {
    /** Replaces the image or carousel. @keywords media slot image carousel */
    media?(props: CardMediaSlotData): any;
    /** Replaces the badges. @keywords badges slot */
    badges?(props: CardMediaSlotData): any;
    /** Replaces the buttons over the media. @keywords media actions slot buttons */
    mediaActions?(props: CardMediaSlotData): any;
    /** Buttons in the bottom corner of the media. @keywords media bottom corner slot */
    mediaBottomActions?(props: CardMediaSlotData): any;
    /** Content over the bottom of the media. @keywords overlay media slot */
    overlay?(props: CardMediaSlotData): any;
    /** Content before the brand. @keywords header slot */
    header?(props: ProductCardSlotData): any;
    /** Replaces the brand. @keywords brand slot */
    brand?(props: ProductCardSlotData): any;
    /** Replaces the title text. @keywords title slot */
    title?(props: ProductCardSlotData): any;
    /** Replaces the entire rating. @keywords rating slot stars */
    rating?(props: ProductCardSlotData): any;
    /** Additional description content. @keywords description slot */
    description?: DescriptionSlots['description'];
    /** Replaces the entire price. @keywords price slot */
    price?(props: ProductCardSlotData): any;
    /** Replaces the availability text. @keywords stock availability slot */
    stock?(props: ProductCardSlotData): any;
    /** Replaces the footer buttons. @keywords actions footer slot buttons */
    actions?(props: ProductCardSlotData): any;
    /** Content after the buttons. @keywords footer slot */
    footer?(props: ProductCardSlotData): any;
    /** Additional body content between price and buttons. @keywords default slot body */
    default?(props: ProductCardSlotData): any;
    /** Replaces a single star. @keywords rating item star slot */
    ratingItem?(props: RatingStar): any;
    /** Replaces the rating value. @keywords rating value slot */
    ratingValue?(props: RatingSlotData): any;
    /** Replaces the number of reviews. @keywords rating count reviews slot */
    ratingCount?(props: RatingSlotData): any;
    /** Content before the price. @keywords price prefix slot */
    pricePrefix?(props: PriceSlotData): any;
    /** Replaces the current price. @keywords price value slot */
    priceValue?(props: PriceSlotData): any;
    /** Replaces the old price. @keywords price old slot */
    priceOld?(props: PriceSlotData): any;
    /** Replaces the discount. @keywords price discount slot */
    priceDiscount?(props: PriceSlotData): any;
    /** Content after the price. @keywords price suffix slot */
    priceSuffix?(props: PriceSlotData): any;
}
/** Available classes for the product card subclasses. @keywords product card classes parts */
export type ProductCardClasses = {
    main: ConstrClass;
    media: string;
    body: string;
    header: string;
    brand: string;
    title: string;
    link: string;
    rating: string;
    description: string;
    price: string;
    stock: string;
    actions: string;
    footer: string;
};