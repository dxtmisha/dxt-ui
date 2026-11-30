// md5:edf232d3833574cf658c64b6c91d879f true
export type HeaderPropsToken = {
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
};
/** Base properties for Header component. @keywords header, properties, basic */
export type HeaderPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & CaptionProps & IconPropsInclude<Icon> & AreaPropsInclude;
/** Properties for Header component. @keywords header, properties */
export type HeaderProps = HeaderPropsBasic & HeaderPropsToken;
/** Default property values for Header component. @keywords header, defaults */
export declare const defaultsHeader: HeaderProps;