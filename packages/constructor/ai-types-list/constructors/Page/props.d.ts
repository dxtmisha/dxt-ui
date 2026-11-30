// md5:429f01b225a8b281eace7c6edf7e61c3 true
export type PagePropsToken = {};
export type PagePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = BlockPropsBasic<Icon, Header>;
/** Page component properties. @keywords page props */
export type PageProps = PagePropsBasic & PagePropsToken;
/** Default values for Page component properties. @keywords page defaults */
export declare const defaultsPage: PageProps;