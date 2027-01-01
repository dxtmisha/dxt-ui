// md5:94b149a0d0ac4c82761cbafa517704ab true
import type { NumberOrString } from '@dxtmisha/functional';
type RatingPropsToken = {};
/** Basic properties of the Rating component. @keywords rating props basic stars value */
export type RatingPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = SchemaPropsInclude & SkeletonPropsInclude & TextRatingPropsInclude & {
    /** Rating value. */
    value?: NumberOrString;
    /** Number of stars. */
    max?: number;
    /** Number of reviews. */
    count?: NumberOrString;
    /** Hides the numeric value. */
    valueHide?: boolean;
    /** Icon of a filled star. */
    iconStar?: IconValue<Icon>;
    /** Icon of a half star. */
    iconStarHalf?: IconValue<Icon>;
    /** Icon of an empty star. */
    iconStarEmpty?: IconValue<Icon>;
};
export type RatingProps = RatingPropsBasic & RatingPropsToken;
/** Default values for Rating properties. @keywords rating defaults max icons */
export declare const defaultsRating: {
    max: number;
    iconStar: string;
    iconStarHalf: string;
    iconStarEmpty: string;
};