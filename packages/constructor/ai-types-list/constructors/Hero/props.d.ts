// md5:4ea508ed48f9badaf9975729164cfe1e true
import type { NumberOrString } from '@dxtmisha/functional';
/** Hero design token properties. @keywords Hero design tokens */
type HeroPropsToken = {
    mediaPosition?: 'background' | 'start' | 'end' | 'top' | 'bottom';
    align?: 'start' | 'center' | 'end';
};
/** Basic properties of the Hero component. @keywords Hero basic props component */
export type HeroPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ActionsPropsInclude<Actions> & DescriptionProps & ImagePropsInclude<Image> & LabelProps & SkeletonPropsInclude & {
    /** Short text above the title. @keywords headline short text title */
    headline?: NumberOrString;
    /** Root HTML tag. @keywords root tag html */
    tag?: string;
    /** HTML tag of the title. @keywords tagHeader title html tag */
    tagHeader?: string;
};
/** Incoming Hero component properties. @keywords Hero props incoming */
export type HeroProps = HeroPropsBasic & HeroPropsToken;
/** Default values for Hero properties. @keywords Hero defaults default values */
export declare const defaultsHero: {
    mediaPosition: string;
    align: string;
    tag: string;
    tagHeader: string;
};