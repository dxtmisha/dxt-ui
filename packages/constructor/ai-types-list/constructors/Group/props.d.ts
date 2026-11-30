// md5:81f9d00e1b61feeb547700c2f4d1c98e true
type GroupPropsToken = {};
/** Basic properties for the Group component. @keywords group, props */
export type GroupPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = BlockPropsBasic<Icon, Header>;
/** Properties for the Group component. @keywords group, props */
export type GroupProps = GroupPropsBasic & GroupPropsToken;
/** Default property values for the Group component. @keywords group, defaults */
export declare const defaultsGroup: {
    area: string;
    tag: string;
    tagHeader: string;
};