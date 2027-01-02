// md5:d91e95638cf55fdeddc45005998b84e2 true
type FeatureCardPropsToken = {
    horizontal?: boolean;
    align?: 'start' | 'center';
};
/** Basic FeatureCard component properties. @keywords FeatureCard props basic actions icon image description click label skeleton */
export type FeatureCardPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ActionsPropsInclude<Actions> & IconPropsInclude<Icon> & ImagePropsInclude<Image> & DescriptionProps & EventClickProps & LabelProps & SkeletonPropsInclude & {
    /** Root element HTML tag. @keywords FeatureCard tag root html */
    tag?: string;
    /** Title element HTML tag. @keywords FeatureCard tagHeader header html */
    tagHeader?: string;
};
export type FeatureCardProps = FeatureCardPropsBasic & FeatureCardPropsToken;
/** Default values for FeatureCard properties. @keywords FeatureCard defaults */
export declare const defaultsFeatureCard: {
    align: string;
    tag: string;
    tagHeader: string;
};