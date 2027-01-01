// md5:c0445cf7e8978ec7b23b510309d63049 true
import { type CardMediaPropsBasic } from '@dxtmisha/constructor/CardMedia';

/** Available option values for the badges direction property. @keywords card media props values badges direction vertical horizontal */
export declare const propsValues: {
    badgesDirection: string[];
};
type PropsToken = {
    badgesDirection?: 'vertical' | 'horizontal';
    inheritRounded?: boolean;
};
/** Incoming properties for the CardMedia component. @keywords card media props properties badges direction rounded */
export type CardMediaProps = CardMediaPropsBasic<ActionsProps, BadgeProps, CarouselProps, ImageProps> & PropsToken;
/** Default values for the CardMedia component properties. @keywords card media defaults properties values */
export declare const defaults: Record<never, never>;
export {};