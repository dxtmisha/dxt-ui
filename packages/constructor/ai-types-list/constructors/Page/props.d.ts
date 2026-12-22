// md5:9cc60f201fd3dcdcb2b7813fa53d0d43 true
type PagePropsToken = {};
/** Base properties for the Page component. @keywords page props base icon header */
export type PagePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = BlockPropsBasic<Icon, Header>;
/** Incoming properties for the Page component. @keywords page props */
export type PageProps = PagePropsBasic & PagePropsToken;
/** Default values for Page properties. @keywords page defaults */
export declare const defaultsPage: PageProps;