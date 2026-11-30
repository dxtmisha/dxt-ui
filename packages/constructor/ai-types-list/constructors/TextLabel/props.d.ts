// md5:bdb67354c8a1b7a063af3bad65bdbf3e true
type TextLabelPropsToken = {};
export type TextLabelPropsBasic = LabelProps & {
    /** HTML tag for wrapping the text. @keywords html, tag, wrapper */
    tag?: string;
};
export type TextLabelProps = TextLabelPropsBasic & TextLabelPropsToken;
/** Default properties for TextLabel. @keywords default, text label */
export declare const defaultsTextLabel: {
    tag: string;
};