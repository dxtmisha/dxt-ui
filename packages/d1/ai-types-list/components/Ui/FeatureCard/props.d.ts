// md5:850fb82f31bb82d369b68ffbecd5e370 true
import { type FeatureCardPropsBasic } from '@dxtmisha/constructor/FeatureCard';
export declare const propsValues: {
    align: string[];
};
type PropsToken = {
    horizontal?: boolean;
    align?: 'start' | 'center';
};
/** Feature card props with horizontal layout and alignment options. @keywords feature card props horizontal align */
export type FeatureCardProps = FeatureCardPropsBasic<ActionsProps, IconProps, ImageProps> & PropsToken;
/** Default property values. @keywords defaults feature card */
export declare const defaults: Record<never, never>;