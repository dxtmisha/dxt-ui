// md5:8181253891963dbc411cf6ffdb422df6 true
type PlaceholderPropsToken = {};
/** Basic properties for the Placeholder component. @keywords placeholder, props, basic */
export type PlaceholderPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic, Actions extends ActionsPropsBasic = ActionsPropsBasic> = ImagePropsInclude<Image> & LabelProps & DescriptionProps & ActionsPropsInclude<Actions>;
/** Incoming properties for the Placeholder component. @keywords placeholder, props */
export type PlaceholderProps = PlaceholderPropsBasic & PlaceholderPropsToken;
/** Default property values for Placeholder. @keywords placeholder, defaults */
export declare const defaultsPlaceholder: {};