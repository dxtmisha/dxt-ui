// md5:6df5a7b104d57a0d5942d3ac3acc60a6 true
import type { ConstrBind, NumberOrString } from '@dxtmisha/functional';
export type RatingStarState = 'full' | 'half' | 'empty';
/** One star of a rating with index, fill state, and exact fill. @keywords rating star index state fill */
export type RatingStar = {
    index: number;
    state: RatingStarState;
    fill: number;
};
/** Data passed to Rating slots. @keywords rating slot data value max count */
export type RatingSlotData = {
    value: number;
    max: number;
    count?: NumberOrString;
};
export type RatingComponentInclude = {
    rating?: object;
};
/** Props for including and configuring Rating. @keywords rating props include value count attrs */
export type RatingPropsInclude<Rating extends RatingPropsBasic = RatingPropsBasic> = {
    rating?: NumberOrString;
    ratingCount?: NumberOrString;
    ratingAttrs?: ConstrBind<Rating>;
};