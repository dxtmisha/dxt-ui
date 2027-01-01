// md5:6e27d326f9428fe7b91b4994b8132b8e true
type TagPropsToken = {
    disabled?: boolean;
    dot?: boolean;
    closable?: boolean;
    hide?: boolean;
};
/** Basic properties of the Tag component @keywords tag props basic */
export type TagPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = AriaLabelPropsInclude & EnabledProps & IconPropsInclude<Icon> & LabelProps & SkeletonPropsInclude & TextClosePropsInclude & {
    iconClose?: IconValue<Icon>;
    tag?: string;
};
/** Incoming properties of the Tag component @keywords tag props */
export type TagProps = TagPropsBasic & TagPropsToken;
/** Default values for Tag properties @keywords tag defaults */
export declare const defaultsTag: {
    tag: string;
    iconClose: string;
};