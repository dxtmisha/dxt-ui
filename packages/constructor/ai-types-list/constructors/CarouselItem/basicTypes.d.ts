// md5:d20fa6d3f542becb0939891392265c7b true
import type { ConstrBind } from '@dxtmisha/functional';
/** Slide item entry for Carousel lists. @keywords carousel slide item list */
export type CarouselItemListItem = ConstrBind<CarouselItemProps> & {
    /** Stable VNode key. @keywords key vnode */
    key?: string | number;
    /** Named slot identifier for custom slide content. @keywords slot index */
    index?: string;
};
/** Properties passed to the default slot. @keywords carousel slot default selected slide */
export type CarouselItemSlotDefault = {
    /** Whether the slide is selected. @keywords selected boolean */
    selected: boolean;
    /** Slide number or identifier. @keywords slide number identifier */
    slide?: number | string;
};
/** Connection interface for CarouselItem. @keywords carousel item component include */
export type CarouselItemComponentInclude = {
    /** CarouselItem configuration. @keywords carousel item config */
    carouselItem?: object;
};
/** Props for embedding CarouselItem attributes in another component. @keywords carousel item attrs include */
export type CarouselItemPropsInclude<CarouselItem extends CarouselItemPropsBasic = CarouselItemPropsBasic> = {
    /** Attributes passed directly to CarouselItem. @keywords carousel item attrs */
    carouselItemAttrs?: ConstrBind<CarouselItem>;
};