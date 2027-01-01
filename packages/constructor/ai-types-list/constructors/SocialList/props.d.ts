// md5:1b51d5d34f6699612d067aeb7cb0f123 true
type SocialListPropsToken = {};
/** Basic properties of the SocialList component. @keywords social list props basic */
export type SocialListPropsBasic<SocialItem extends SocialItemPropsBasic = SocialItemPropsBasic> = SocialItemPropsInclude<SocialItem> & AriaLabelPropsInclude & Pick<AriaByPropsInclude, 'ariaLabelledby'> & AriaRolePropsInclude & SkeletonPropsInclude;
/** Incoming properties of the SocialList component. @keywords social list props */
export type SocialListProps = SocialListPropsBasic & SocialListPropsToken;
/** Default values for SocialList properties. @keywords social list defaults */
export declare const defaultsSocialList: {
    role: string;
};