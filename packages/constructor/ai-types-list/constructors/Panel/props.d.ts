// md5:4ccd004ab17595c19f4087a02a0e22d3 true
/** Panel design token properties. */
type PanelPropsToken = {
    divider?: boolean;
};
/** Basic properties of the Panel component. @keywords panel basic props */
export type PanelPropsBasic = {
    /** HTML tag name for the root element. */
    tag?: string;
};
/** Incoming properties of the Panel component. @keywords panel props properties incoming */
export type PanelProps = PanelPropsBasic & PanelPropsToken;
/** Default values for Panel properties. @keywords panel defaults default values */
export declare const defaultsPanel: {
    tag: string;
};
export {};