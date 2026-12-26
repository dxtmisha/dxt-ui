// md5:52a72c371e88a4c834569333a48b8375 true
type SectionPropsToken = {};
export type SectionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = BlockPropsBasic<Icon, Header>;
export type SectionProps = SectionPropsBasic & SectionPropsToken;
/** Default property values for Section. @keywords section defaults props */
export declare const defaultsSection: SectionProps;