// md5:723aec5f655e84bd94f020d6ba4d1ba1 true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
/** Badge text or badge properties. @keywords card media badge text props */
export type CardMediaBadge<Badge extends BadgePropsBasic = BadgePropsBasic> = NumberOrString | ConstrBind<Badge>;
export type CardMediaBadgesDirection = 'vertical' | 'horizontal';
/** Data passed to CardMedia slots. @keywords card media slot data badges direction */
export type CardMediaSlotData = {
    /** Badges rendered over the media. */
    badges: CardMediaBadge[];
    /** Direction of the badges. */
    badgesDirection: CardMediaBadgesDirection;
};
/** Events emitted by components that embed CardMedia. @keywords card media emits events action click route */
export type CardMediaEmitsInclude = {
    /** Click on a button over the media. */
    mediaActions: EventClickEmits['click'];
    /** Click without an event. */
    mediaActionsLite: EventClickEmits['clickLite'];
    /** Navigation to a route. */
    mediaActionsTo: EventClickEmits['clickTo'];
};
/** Component map for including the CardMedia component. @keywords card media component include map */
export type CardMediaComponentInclude = {
    /** CardMedia component configuration. */
    cardMedia?: object;
};
/** Props for including and configuring the CardMedia component. @keywords card media props include image carousel badges actions */
export type CardMediaPropsInclude<CardMedia extends CardMediaPropsBasic = CardMediaPropsBasic> = {
    /** Image of the media area. */
    image?: CardMedia['image'];
    /** Additional attributes of the image. */
    imageAttrs?: CardMedia['imageAttrs'];
    /** Carousel configuration instead of a single image. */
    carouselAttrs?: CardMedia['carouselAttrs'];
    /** Plays the carousel while hovered; a number sets the interval in ms. */
    autoplayOnHover?: CardMedia['autoplayOnHover'];
    /** Badges over the media. */
    badges?: CardMedia['badges'];
    /** Direction of the badges, a column by default. */
    badgesDirection?: CardMediaBadgesDirection;
    /** Buttons over the media. */
    mediaActionsList?: CardMedia['actionsList'];
    /** Makes the buttons over the media inert. */
    actionsInert?: CardMedia['actionsInert'];
    /** Additional attributes for CardMedia. */
    cardMediaAttrs?: ConstrBind<CardMedia>;
};