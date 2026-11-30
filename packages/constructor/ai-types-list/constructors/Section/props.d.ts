// md5:29126b7bbcc05e0b5ebfefb0305bb9ed true
export type SectionPropsToken = {};
/** Basic Section component properties. @keywords section, basic, props */
export type SectionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = BlockPropsBasic<Icon, Header>;
/** Complete Section component properties. @keywords section, props */
export type SectionProps = SectionPropsBasic & SectionPropsToken;
/** Default property values for Section component. @keywords section, defaults */
export declare const defaultsSection: {
  area: string;
  tag: string;
  tagHeader: string;
};