// md5:cfc7ee2b27a7a4f32ea4aa67d0fcda13 true
import type { InputSocialTypeValue } from '@dxtmisha/media';
type SocialItemPropsToken = {};
/** Basic properties of the SocialItem component. @keywords social item basic props */
export type SocialItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & SkeletonPropsInclude & {
    /** Social network type. */
    type?: InputSocialTypeValue;
    /** Username or profile address. */
    value?: string;
    /** Ready link; takes priority over `value`. */
    href?: string;
    /** Link target. */
    target?: string;
    /** Social network icon. */
    icon?: IconValue<Icon>;
};
/** Incoming properties for SocialItem. @keywords social item props */
export type SocialItemProps = SocialItemPropsBasic & SocialItemPropsToken;
/** Default SocialItem property values. */
export declare const defaultsSocialItem: {
    target: string;
};
export {};