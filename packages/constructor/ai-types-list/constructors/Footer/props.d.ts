// md5:9292efa14001a3ab843eb2948e43d102 true
type FooterPropsToken = {
    divider?: boolean;
};
export type FooterPropsBasic = AreaPropsInclude & {
    /** HTML tag for root element; defaults to `'footer'`. @keywords footer tag html root */
    tag?: string;
};
export type FooterProps = FooterPropsBasic & FooterPropsToken;
/** Default Footer property values. @keywords footer defaults props */
export declare const defaultsFooter: {
    area: string;
    tag: string;
};