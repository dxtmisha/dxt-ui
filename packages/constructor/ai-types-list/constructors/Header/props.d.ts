// md5:c36bbb3b5d6b6c2887cc1cfbab0005ab true
type HeaderPropsToken = {
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};
/** Base properties for Header component. @keywords Header base props */
export type HeaderPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & CaptionProps & IconPropsInclude<Icon> & AreaPropsInclude;
export type HeaderProps = HeaderPropsBasic & HeaderPropsToken;
/** Default values for Header properties. @keywords Header defaults default props */
export declare const defaultsHeader: HeaderProps;