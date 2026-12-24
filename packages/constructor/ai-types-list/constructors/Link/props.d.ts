// md5:fbd4245ea6421b3b05bc43087660bd1c true
type LinkPropsToken = {
    focus?: boolean;
    disabled?: boolean;
    selected?: boolean;
    readonly?: boolean;
};
/** Basic Link component props: label, state, trailing icon, click events, href, and aria label. @keywords link props basic href icon */
export type LinkPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & EnabledProps & IconTrailingPropsInclude<Icon> & EventClickProps & ConstrHrefProps & AriaLabelPropsInclude;
/** Incoming Link props combining basic properties with token state. @keywords link props incoming token state */
export type LinkProps = LinkPropsBasic & LinkPropsToken;
export declare const defaultsLink: {};
export {};