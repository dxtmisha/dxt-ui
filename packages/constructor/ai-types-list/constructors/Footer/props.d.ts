// md5:89a523e1b9379afb5fdfd37b4f154bc6 true
type FooterPropsToken = {
    align?: 'stretch' | 'start' | 'center' | 'end';
    divider?: boolean;
};
export type FooterPropsBasic = AreaPropsInclude & {
    /** Root HTML tag (default: `'footer'`). @keywords footer tag root */
    tag?: string;
};
export type FooterProps = FooterPropsBasic & FooterPropsToken;
/** Default values for Footer component properties. @keywords footer defaults */
export declare const defaultsFooter: {
    align: string;
    area: string;
    tag: string;
};