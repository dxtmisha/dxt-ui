// md5:98ade06ffee03057dc0aa5eec959673d true
type SectionPropsToken = {};
/** Base props interface for Section component. @keywords section props basic icon header */
export type SectionPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Header extends HeaderPropsBasic = HeaderPropsBasic> = BlockPropsBasic<Icon, Header>;
/** Incoming properties type for Section component. @keywords section props incoming */
export type SectionProps = SectionPropsBasic & SectionPropsToken;
/** Default values for Section properties. @keywords section defaults area tag header */
export declare const defaultsSection: {
    area: string;
    tag: string;
    tagHeader: string;
};