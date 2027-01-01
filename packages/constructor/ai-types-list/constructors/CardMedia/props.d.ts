// md5:99027be2b3eacf08352abc623e222cf9 true
type CardMediaPropsToken = {
    badgesDirection?: 'vertical' | 'horizontal';
};
/** Basic CardMedia component properties. @keywords CardMedia props basic component */
export type CardMediaPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Carousel extends CarouselPropsBasic = CarouselPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ActionsPropsInclude<Actions> & CarouselPropsInclude<Carousel> & ImagePropsInclude<Image> & SkeletonPropsInclude & {
    /** Badges over the media. @keywords CardMedia badges media overlay */
    badges?: CardMediaBadge<Badge>[];
    /** Plays carousel on hover; number sets interval in ms. @keywords CardMedia autoplay hover carousel interval */
    autoplayOnHover?: boolean | number;
    /** Makes buttons over media inert. @keywords CardMedia actions inert buttons */
    actionsInert?: boolean;
};
export type CardMediaProps = CardMediaPropsBasic & CardMediaPropsToken;
/** Default values for CardMedia properties. @keywords CardMedia defaults */
export declare const defaultsCardMedia: {
    badgesDirection: string;
};