// md5:c9bd6c033909246be0c2cdb5e477d4d5 true
import type { ConstrBind } from '@dxtmisha/functional';
/** Step mode for CarouselMultiple navigation: number advances by up to that many visible slides (auto-capped), 'page' advances by a full visible batch, 'overlap' advances so last visible becomes first. @keywords CarouselMultiple step navigation page overlap slide */
export type CarouselMultipleStep = number | 'page' | 'overlap';
/** CarouselMultiple component include configuration. @keywords CarouselMultiple component include */
export type CarouselMultipleComponentInclude = {
    /** CarouselMultiple component configuration */
    carouselMultiple?: object;
};
/** Props for embedding CarouselMultiple attributes inside another component. @keywords CarouselMultiple props include attrs */
export type CarouselMultiplePropsInclude<CarouselMultiple extends CarouselMultiplePropsBasic = CarouselMultiplePropsBasic> = {
    /** Bound attributes passed directly to CarouselMultiple */
    carouselMultipleAttrs?: ConstrBind<CarouselMultiple>;
};