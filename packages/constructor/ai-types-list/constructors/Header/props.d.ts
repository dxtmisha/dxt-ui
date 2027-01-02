// md5:d1fc22bbf42c76c216ebeab8156ffc31 true
/** Token properties for Header component. @keywords header token props */
type HeaderPropsToken = {
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    align?: 'stretch' | 'start' | 'center' | 'end';
};
/** Base properties for Header component. @keywords header props basic */
export type HeaderPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & CaptionProps & IconPropsInclude<Icon> & AreaPropsInclude;
/** Incoming properties for Header component. @keywords header props */
export type HeaderProps = HeaderPropsBasic & HeaderPropsToken;
/** Default values for Header properties. @keywords header defaults props */
export declare const defaultsHeader: HeaderProps;