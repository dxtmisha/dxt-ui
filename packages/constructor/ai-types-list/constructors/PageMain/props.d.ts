// md5:e95fa96e92f7ec7c4a227b6f350f6988 true
type PageMainPropsToken = {};
/** Basic properties of the PageMain component. @keywords PageMain props basic tag */
export type PageMainPropsBasic = AreaPropsInclude & {
    /** Root HTML tag; defaults to `'main'`. @keywords PageMain tag html root */
    tag?: string;
};
/** Incoming PageMain properties. @keywords PageMain props */
export type PageMainProps = PageMainPropsBasic & PageMainPropsToken;
/** Default PageMain property values. @keywords PageMain defaults */
export declare const defaultsPageMain: PageMainProps;
export {};