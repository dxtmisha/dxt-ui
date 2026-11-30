// md5:bfd11226481b30bbefbc010dce70525b true
type TextDescriptionPropsToken = {};
export type TextDescriptionPropsBasic = DescriptionProps & {
  /** HTML tag for wrapping the description. */
  tag?: string;
};
/** Properties for the TextDescription component. @keywords text, description, props */
export type TextDescriptionProps = TextDescriptionPropsBasic & TextDescriptionPropsToken;
/** Default values for TextDescription properties. @keywords text, description, defaults */
export declare const defaultsTextDescription: {
  tag: string;
};